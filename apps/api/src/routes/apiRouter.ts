import crypto from "node:crypto";
import { Router, type Response } from "express";
import {
  adminCreateCourseSchema,
  connectMessageSchema,
  contactEnquirySchema,
  createOrderSchema,
  forgotPasswordSchema,
  guruAiPromptSchema,
  loginSchema,
  quickMeetBookingSchema,
  registerSchema,
  testAnswerSubmitSchema,
  verifyDemoPaymentSchema,
} from "@hind-guru/validation";
import type { User } from "@hind-guru/types";
import { env } from "../config/env";
import { authenticate, optionalAuth, requireRole, type AuthenticatedRequest } from "../middleware/auth";
import { generateGuruAiResponse } from "../services/guruAiAdapter";
import { demoStore, type StoredUser } from "../store/demoStore";
import {
  hashPassword,
  signAccessToken,
  signRefreshToken,
  verifyPassword,
  verifyRefreshToken,
} from "../utils/security";

export const apiRouter = Router();

function toPublicUser(u: StoredUser): User {
  const { passwordHash: _ignored, ...rest } = u;
  return rest;
}

function issueSession(user: StoredUser) {
  const jti = crypto.randomUUID();
  demoStore.refreshTokens.set(jti, { userId: user.id, revoked: false });
  return {
    user: toPublicUser(user),
    tokens: {
      accessToken: signAccessToken(user.id, user.email, user.role),
      refreshToken: signRefreshToken(user.id, user.email, user.role, jti),
      expiresInSeconds: env.accessTtlSeconds,
    },
  };
}

function badRequest(res: Response, message: string) {
  res.status(400).json({ success: false, message });
}

// Health & OpenAPI Spec
apiRouter.get("/health", (_req, res) => {
  res.json({
    success: true,
    data: {
      status: "ok",
      mode: "demo_adapter",
      aiProvider: env.aiApiKey ? env.aiProvider : "demo",
      paymentProvider: env.paymentProvider,
      videoProvider: env.videoProvider,
      timestamp: new Date().toISOString(),
    },
  });
});

apiRouter.get("/openapi.json", (_req, res) => {
  res.json({
    openapi: "3.0.3",
    info: {
      title: "The Hind Guru Academy API",
      version: "1.0.0",
      description: "REST API for Web (Next.js) and Mobile (Expo React Native) clients.",
    },
    servers: [{ url: "/api/v1" }],
    paths: {
      "/health": { get: { summary: "Service health & adapter status" } },
      "/auth/register": { post: { summary: "Register a student account" } },
      "/auth/login": { post: { summary: "Authenticate & receive JWT + refresh token" } },
      "/auth/refresh": { post: { summary: "Rotate refresh token" } },
      "/auth/me": { get: { summary: "Current authenticated profile" } },
      "/courses": { get: { summary: "Browse & filter published courses" } },
      "/courses/{slug}": { get: { summary: "Course details & lesson preview gating" } },
      "/faculty": { get: { summary: "Faculty directory" } },
      "/tests": { get: { summary: "Test series catalog" } },
      "/tests/{testId}/attempts": { post: { summary: "Start server-timed exam attempt" } },
      "/tests/attempts/{attemptId}/submit": { post: { summary: "Server-side grading & submission" } },
      "/guru-ai/chat": { post: { summary: "Ask Guru AI academic assistant" } },
      "/shorts": { get: { summary: "Educational Guru Shorts feed" } },
      "/connect/messages": { post: { summary: "Send student-faculty Guru Connect message" } },
      "/quick-meet/bookings": { post: { summary: "Book 1-on-1 Quick Meet (conflict-checked)" } },
      "/payments/orders": { post: { summary: "Create enrollment payment order" } },
      "/payments/verify-demo": { post: { summary: "Verify demo payment & activate enrollment" } },
      "/admin/overview": { get: { summary: "Admin/SuperAdmin platform overview & audit logs" } },
    },
  });
});

// ================= AUTH =================
apiRouter.post("/auth/register", (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return badRequest(res, parsed.error.issues[0]?.message || "Invalid registration payload");
  }

  const emailLower = parsed.data.email.toLowerCase();
  if (demoStore.users.some((u) => u.email.toLowerCase() === emailLower)) {
    return res.status(409).json({ success: false, message: "An account with this email already exists" });
  }

  const newUser: StoredUser = {
    id: `usr-${crypto.randomUUID().slice(0, 8)}`,
    name: parsed.data.name,
    email: emailLower,
    phone: parsed.data.phone || undefined,
    role: "STUDENT",
    verifiedEmail: false,
    targetExam: parsed.data.targetExam,
    classLevel: parsed.data.classLevel,
    isDemo: true,
    passwordHash: hashPassword(parsed.data.password),
    createdAt: new Date().toISOString(),
  };

  demoStore.users.push(newUser);
  demoStore.auditLogs.unshift({
    id: `aud-${crypto.randomUUID().slice(0, 8)}`,
    actorId: newUser.id,
    actorEmail: newUser.email,
    actorRole: newUser.role,
    action: "USER_REGISTERED",
    target: newUser.email,
    timestamp: new Date().toISOString(),
  });

  res.status(201).json({ success: true, data: issueSession(newUser) });
});

apiRouter.post("/auth/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return badRequest(res, parsed.error.issues[0]?.message || "Invalid login credentials");
  }

  const user = demoStore.users.find((u) => u.email.toLowerCase() === parsed.data.email.toLowerCase());
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  res.json({ success: true, data: issueSession(user) });
});

apiRouter.post("/auth/refresh", (req, res) => {
  const token = typeof req.body?.refreshToken === "string" ? req.body.refreshToken : "";
  if (!token) return badRequest(res, "Refresh token required");

  try {
    const payload = verifyRefreshToken(token);
    const record = payload.jti ? demoStore.refreshTokens.get(payload.jti) : undefined;
    if (!record || record.revoked) {
      return res.status(401).json({ success: false, message: "Refresh token revoked or unknown" });
    }
    record.revoked = true;
    const user = demoStore.users.find((u) => u.id === payload.sub);
    if (!user) return res.status(401).json({ success: false, message: "User not found" });

    res.json({ success: true, data: issueSession(user) });
  } catch {
    res.status(401).json({ success: false, message: "Invalid or expired refresh token" });
  }
});

apiRouter.post("/auth/forgot-password", (req, res) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, "Valid email is required");

  res.json({
    success: true,
    data: {
      resetRequested: true,
      demoHint: "Demo mode: Password reset emails are not sent without SMTP credentials.",
    },
  });
});

apiRouter.get("/auth/me", authenticate, (req: AuthenticatedRequest, res) => {
  const user = demoStore.users.find((u) => u.id === req.auth?.sub);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, data: toPublicUser(user) });
});

// ================= COURSES & FACULTY =================
apiRouter.get("/courses", (req, res) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const search = typeof req.query.search === "string" ? req.query.search.toLowerCase().trim() : undefined;
  const sort = typeof req.query.sort === "string" ? req.query.sort : "popular";

  let list = demoStore.courses.filter((c) => c.published);
  if (category && category !== "ALL") {
    list = list.filter((c) => c.category === category);
  }
  if (search) {
    list = list.filter(
      (c) =>
        c.title.toLowerCase().includes(search) ||
        c.subtitle.toLowerCase().includes(search) ||
        c.category.toLowerCase().includes(search)
    );
  }
  if (sort === "lectures") {
    list = [...list].sort((a, b) => b.lectureCount - a.lectureCount);
  }

  res.json({
    success: true,
    data: list,
    meta: { total: list.length, mode: "demo" },
  });
});

apiRouter.get("/courses/:slug", optionalAuth, (req: AuthenticatedRequest, res) => {
  const course = demoStore.courses.find((c) => c.slug === req.params.slug || c.id === req.params.slug);
  if (!course) return res.status(404).json({ success: false, message: "Course not found" });

  const isEnrolled = req.auth
    ? demoStore.enrollments.some(
        (e) => e.studentId === req.auth?.sub && e.courseId === course.id && e.status === "ACTIVE"
      ) || ["ADMIN", "SUPER_ADMIN", "FACULTY"].includes(req.auth.role)
    : false;

  // Enforce backend content gating for paid lessons
  const gatedCourse = {
    ...course,
    modules: course.modules.map((m) => ({
      ...m,
      lessons: m.lessons.map((l) => ({
        ...l,
        videoRef: isEnrolled || l.isFreePreview ? l.videoRef : "LOCKED_ENROLLMENT_REQUIRED",
        notesUrl: isEnrolled || l.isFreePreview ? l.notesUrl : undefined,
      })),
    })),
  };

  res.json({ success: true, data: gatedCourse, meta: { mode: "demo" } });
});

apiRouter.get("/faculty", (_req, res) => {
  res.json({ success: true, data: demoStore.faculty });
});

apiRouter.get("/faculty/:id", (req, res) => {
  const item = demoStore.faculty.find((f) => f.id === req.params.id);
  if (!item) return res.status(404).json({ success: false, message: "Faculty profile not found" });
  res.json({ success: true, data: item });
});

apiRouter.get("/live-classes", (_req, res) => {
  res.json({ success: true, data: demoStore.liveClasses, meta: { mode: "demo" } });
});

// ================= TEST SERIES & EXAM ENGINE =================
apiRouter.get("/tests", (_req, res) => {
  res.json({ success: true, data: demoStore.tests.filter((t) => t.published), meta: { mode: "demo" } });
});

apiRouter.get("/tests/:slug", (req, res) => {
  const test = demoStore.tests.find((t) => t.slug === req.params.slug || t.id === req.params.slug);
  if (!test) return res.status(404).json({ success: false, message: "Test series not found" });

  // Strip answer keys on public preview
  const questions = demoStore.testQuestions
    .filter((q) => q.testId === test.id)
    .map(({ correctOptionId: _o, correctNumerical: _n, explanation: _e, ...safe }) => safe);

  res.json({ success: true, data: { test, questions }, meta: { mode: "demo" } });
});

apiRouter.post("/tests/:testId/attempts", authenticate, (req: AuthenticatedRequest, res) => {
  const test = demoStore.tests.find((t) => t.id === req.params.testId || t.slug === req.params.testId);
  if (!test) return res.status(404).json({ success: false, message: "Test not found" });

  const now = Date.now();
  const attempt = {
    id: `att-${crypto.randomUUID().slice(0, 8)}`,
    testId: test.id,
    studentId: req.auth!.sub,
    startedAt: new Date(now).toISOString(),
    expiresAt: new Date(now + test.durationMinutes * 60_000).toISOString(),
    status: "IN_PROGRESS" as const,
    answers: {},
    markedForReview: [],
  };
  demoStore.testAttempts.push(attempt);

  const questions = demoStore.testQuestions
    .filter((q) => q.testId === test.id)
    .map(({ correctOptionId: _o, correctNumerical: _n, explanation: _e, ...safe }) => safe);

  res.status(201).json({ success: true, data: { attempt, questions } });
});

apiRouter.post("/tests/attempts/:attemptId/submit", authenticate, (req: AuthenticatedRequest, res) => {
  const attempt = demoStore.testAttempts.find((a) => a.id === req.params.attemptId);
  if (!attempt) return res.status(404).json({ success: false, message: "Attempt not found" });
  if (attempt.studentId !== req.auth!.sub) {
    return res.status(403).json({ success: false, message: "Cannot submit another student's attempt" });
  }
  if (attempt.status === "SUBMITTED") {
    return res.status(409).json({ success: false, message: "Attempt already submitted" });
  }

  const parsed = testAnswerSubmitSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, "Invalid submission payload");

  const now = Date.now();
  const isExpired = now > new Date(attempt.expiresAt).getTime() + 15_000; // 15s network grace
  const questions = demoStore.testQuestions.filter((q) => q.testId === attempt.testId);

  let score = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;

  const breakdown = questions.map((q) => {
    const submittedVal = parsed.data.answers[q.id];
    if (submittedVal === undefined || submittedVal === "") {
      unattemptedCount++;
      return { questionId: q.id, isCorrect: false, explanation: q.explanation };
    }
    let isCorrect = false;
    if (q.type === "MCQ") {
      isCorrect = submittedVal === q.correctOptionId;
    } else if (q.type === "NUMERICAL" && q.correctNumerical !== undefined) {
      isCorrect = Math.abs(Number(submittedVal) - q.correctNumerical) < 0.01;
    }

    if (isCorrect) {
      correctCount++;
      score += q.marks;
    } else {
      incorrectCount++;
      score -= q.negativeMarks;
    }
    return { questionId: q.id, isCorrect, explanation: q.explanation };
  });

  const attempted = correctCount + incorrectCount;
  attempt.answers = parsed.data.answers;
  attempt.markedForReview = parsed.data.markedForReview;
  attempt.submittedAt = new Date(now).toISOString();
  attempt.status = isExpired ? "EXPIRED" : "SUBMITTED";
  attempt.score = Number(score.toFixed(2));
  attempt.correctCount = correctCount;
  attempt.incorrectCount = incorrectCount;
  attempt.unattemptedCount = unattemptedCount;
  attempt.accuracyPercent = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;

  res.json({ success: true, data: { attempt, breakdown } });
});

apiRouter.get("/tests/attempts/me", authenticate, (req: AuthenticatedRequest, res) => {
  const mine = demoStore.testAttempts.filter((a) => a.studentId === req.auth!.sub);
  res.json({ success: true, data: mine });
});

// ================= GURU AI =================
apiRouter.get("/guru-ai/conversations", authenticate, (req: AuthenticatedRequest, res) => {
  const list = demoStore.guruAiConversations.filter((c) => c.studentId === req.auth!.sub);
  res.json({ success: true, data: list });
});

apiRouter.post("/guru-ai/chat", optionalAuth, async (req: AuthenticatedRequest, res) => {
  const parsed = guruAiPromptSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, parsed.error.issues[0]?.message || "Invalid AI request");

  const aiReply = await generateGuruAiResponse(parsed.data.prompt, parsed.data.subject);
  const now = new Date().toISOString();
  const userId = req.auth?.sub || "guest";

  let conv = parsed.data.conversationId
    ? demoStore.guruAiConversations.find((c) => c.id === parsed.data.conversationId && c.studentId === userId)
    : undefined;

  if (!conv) {
    conv = {
      id: `ai-${crypto.randomUUID().slice(0, 8)}`,
      studentId: userId,
      title: parsed.data.prompt.slice(0, 48),
      subject: parsed.data.subject,
      messages: [],
      updatedAt: now,
    };
    if (req.auth) {
      demoStore.guruAiConversations.unshift(conv);
    }
  }

  conv.messages.push(
    {
      id: `msg-${crypto.randomUUID().slice(0, 8)}`,
      role: "user",
      content: parsed.data.prompt,
      subject: parsed.data.subject,
      createdAt: now,
      providerMode: aiReply.providerMode,
    },
    {
      id: `msg-${crypto.randomUUID().slice(0, 8)}`,
      role: "assistant",
      content: aiReply.reply,
      subject: parsed.data.subject,
      createdAt: new Date().toISOString(),
      providerMode: aiReply.providerMode,
    }
  );
  conv.updatedAt = new Date().toISOString();

  res.json({ success: true, data: conv, meta: { mode: aiReply.providerMode } });
});

// ================= GURU SHORTS =================
apiRouter.get("/shorts", (req, res) => {
  const cat = typeof req.query.category === "string" ? req.query.category : undefined;
  const list = cat && cat !== "ALL" ? demoStore.shorts.filter((s) => s.category === cat) : demoStore.shorts;
  res.json({ success: true, data: list, meta: { mode: "demo" } });
});

apiRouter.post("/shorts/:id/like", (req, res) => {
  const item = demoStore.shorts.find((s) => s.id === req.params.id);
  if (!item) return res.status(404).json({ success: false, message: "Short not found" });
  item.likes += 1;
  res.json({ success: true, data: item });
});

// ================= GURU CONNECT =================
apiRouter.get("/connect/conversations", authenticate, (req: AuthenticatedRequest, res) => {
  const list = demoStore.connectConversations.filter(
    (c) => c.studentId === req.auth!.sub || req.auth!.role === "FACULTY" || req.auth!.role === "ADMIN"
  );
  res.json({ success: true, data: list });
});

apiRouter.get("/connect/conversations/:id/messages", authenticate, (req: AuthenticatedRequest, res) => {
  const conv = demoStore.connectConversations.find((c) => c.id === req.params.id);
  if (!conv) return res.status(404).json({ success: false, message: "Conversation not found" });
  if (conv.studentId !== req.auth!.sub && !["FACULTY", "ADMIN", "SUPER_ADMIN"].includes(req.auth!.role)) {
    return res.status(403).json({ success: false, message: "Unauthorized conversation access" });
  }
  const messages = demoStore.connectMessages.filter((m) => m.conversationId === conv.id);
  res.json({ success: true, data: messages });
});

apiRouter.post("/connect/messages", authenticate, (req: AuthenticatedRequest, res) => {
  const parsed = connectMessageSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, parsed.error.issues[0]?.message || "Invalid message");

  const faculty = demoStore.faculty.find((f) => f.id === parsed.data.facultyId);
  if (!faculty) return res.status(404).json({ success: false, message: "Faculty member not found" });

  const sender = demoStore.users.find((u) => u.id === req.auth!.sub);
  let conv = demoStore.connectConversations.find(
    (c) => c.studentId === req.auth!.sub && c.facultyId === faculty.id
  );

  const now = new Date().toISOString();
  if (!conv) {
    conv = {
      id: `conn-${crypto.randomUUID().slice(0, 8)}`,
      studentId: req.auth!.sub,
      studentName: sender?.name || "Student",
      facultyId: faculty.id,
      facultyName: faculty.name,
      facultySubject: faculty.subject,
      lastMessage: parsed.data.content,
      unreadCount: 0,
      updatedAt: now,
    };
    demoStore.connectConversations.unshift(conv);
  } else {
    conv.lastMessage = parsed.data.content;
    conv.updatedAt = now;
  }

  const msg = {
    id: `cmsg-${crypto.randomUUID().slice(0, 8)}`,
    conversationId: conv.id,
    senderId: req.auth!.sub,
    senderName: sender?.name || "Student",
    senderRole: req.auth!.role,
    content: parsed.data.content,
    attachmentName: parsed.data.attachmentName,
    read: false,
    createdAt: now,
  };
  demoStore.connectMessages.push(msg);

  res.status(201).json({ success: true, data: { conversation: conv, message: msg } });
});

// ================= GURU QUICK MEET =================
apiRouter.get("/quick-meet/bookings", authenticate, (req: AuthenticatedRequest, res) => {
  const list = demoStore.quickMeetBookings.filter(
    (b) => b.studentId === req.auth!.sub || ["FACULTY", "ADMIN", "SUPER_ADMIN"].includes(req.auth!.role)
  );
  res.json({ success: true, data: list, meta: { mode: "demo" } });
});

apiRouter.post("/quick-meet/bookings", authenticate, (req: AuthenticatedRequest, res) => {
  const parsed = quickMeetBookingSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, parsed.error.issues[0]?.message || "Invalid booking");

  const faculty = demoStore.faculty.find((f) => f.id === parsed.data.facultyId);
  if (!faculty) return res.status(404).json({ success: false, message: "Faculty not found" });

  // Double-booking prevention
  const conflict = demoStore.quickMeetBookings.find(
    (b) =>
      b.facultyId === faculty.id &&
      b.slotDate === parsed.data.slotDate &&
      b.slotTime === parsed.data.slotTime &&
      b.status !== "CANCELLED"
  );
  if (conflict) {
    return res.status(409).json({
      success: false,
      message: `${faculty.name} already has a confirmed slot on ${parsed.data.slotDate} at ${parsed.data.slotTime}.`,
    });
  }

  const user = demoStore.users.find((u) => u.id === req.auth!.sub);
  const booking = {
    id: `qm-${crypto.randomUUID().slice(0, 8)}`,
    studentId: req.auth!.sub,
    studentName: user?.name || "Student",
    facultyId: faculty.id,
    facultyName: faculty.name,
    facultySubject: faculty.subject,
    slotDate: parsed.data.slotDate,
    slotTime: parsed.data.slotTime,
    durationMinutes: parsed.data.durationMinutes,
    topic: parsed.data.topic,
    status: "CONFIRMED" as const,
    meetingRoomCode: `HGA-MEET-${Math.floor(1000 + Math.random() * 9000)}`,
    providerMode: "demo" as const,
    createdAt: new Date().toISOString(),
  };

  demoStore.quickMeetBookings.unshift(booking);
  res.status(201).json({ success: true, data: booking, meta: { mode: "demo" } });
});

apiRouter.post("/quick-meet/bookings/:id/cancel", authenticate, (req: AuthenticatedRequest, res) => {
  const booking = demoStore.quickMeetBookings.find((b) => b.id === req.params.id);
  if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
  if (booking.studentId !== req.auth!.sub && !["ADMIN", "SUPER_ADMIN"].includes(req.auth!.role)) {
    return res.status(403).json({ success: false, message: "Unauthorized to cancel this booking" });
  }
  booking.status = "CANCELLED";
  res.json({ success: true, data: booking });
});

// ================= ENROLLMENTS & PAYMENTS =================
apiRouter.get("/enrollments/me", authenticate, (req: AuthenticatedRequest, res) => {
  const list = demoStore.enrollments.filter((e) => e.studentId === req.auth!.sub);
  res.json({ success: true, data: list });
});

apiRouter.post("/enrollments/:id/lessons/:lessonId/complete", authenticate, (req: AuthenticatedRequest, res) => {
  const enr = demoStore.enrollments.find((e) => e.id === req.params.id && e.studentId === req.auth!.sub);
  if (!enr) return res.status(404).json({ success: false, message: "Enrollment not found" });
  const lessonId = String(req.params.lessonId);
  if (!enr.completedLessonIds.includes(lessonId)) {
    enr.completedLessonIds.push(lessonId);
  }
  enr.lastLessonId = lessonId;
  res.json({ success: true, data: enr });
});

apiRouter.post("/enrollments/:id/lessons/:lessonId/bookmark", authenticate, (req: AuthenticatedRequest, res) => {
  const enr = demoStore.enrollments.find((e) => e.id === req.params.id && e.studentId === req.auth!.sub);
  if (!enr) return res.status(404).json({ success: false, message: "Enrollment not found" });
  const lessonId = String(req.params.lessonId);
  const idx = enr.bookmarkedLessonIds.indexOf(lessonId);
  if (idx >= 0) {
    enr.bookmarkedLessonIds.splice(idx, 1);
  } else {
    enr.bookmarkedLessonIds.push(lessonId);
  }
  res.json({ success: true, data: enr });
});

apiRouter.post("/payments/orders", authenticate, (req: AuthenticatedRequest, res) => {
  const parsed = createOrderSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, "Course ID is required");

  const course = demoStore.courses.find((c) => c.id === parsed.data.courseId);
  if (!course) return res.status(404).json({ success: false, message: "Course not found" });

  const order = {
    id: `ord-${crypto.randomUUID().slice(0, 8)}`,
    studentId: req.auth!.sub,
    courseId: course.id,
    courseTitle: course.title,
    amountInr: course.priceInr ?? 0,
    currency: "INR" as const,
    status: "CREATED" as const,
    gatewayMode: "demo_sandbox" as const,
    receiptNumber: `HGA-RCPT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
  };

  demoStore.orders.unshift(order);
  res.status(201).json({ success: true, data: order, meta: { mode: "demo" } });
});

apiRouter.post("/payments/verify-demo", authenticate, (req: AuthenticatedRequest, res) => {
  const parsed = verifyDemoPaymentSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, "Order ID is required");

  const order = demoStore.orders.find((o) => o.id === parsed.data.orderId && o.studentId === req.auth!.sub);
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });

  order.status = parsed.data.outcome;
  if (parsed.data.outcome !== "PAID") {
    return res.json({ success: true, data: { order } });
  }

  let enrollment = demoStore.enrollments.find(
    (e) => e.studentId === req.auth!.sub && e.courseId === order.courseId
  );
  if (!enrollment) {
    enrollment = {
      id: `enr-${crypto.randomUUID().slice(0, 8)}`,
      studentId: req.auth!.sub,
      courseId: order.courseId,
      orderId: order.id,
      status: "ACTIVE",
      completedLessonIds: [],
      bookmarkedLessonIds: [],
      enrolledAt: new Date().toISOString(),
    };
    demoStore.enrollments.unshift(enrollment);
  }

  demoStore.notifications.unshift({
    id: `notif-${crypto.randomUUID().slice(0, 8)}`,
    userId: req.auth!.sub,
    title: "Course Enrollment Confirmed (Demo)",
    body: `You are now enrolled in ${order.courseTitle}.`,
    type: "ENROLLMENT",
    read: false,
    createdAt: new Date().toISOString(),
  });

  res.json({ success: true, data: { order, enrollment }, meta: { mode: "demo" } });
});

apiRouter.get("/payments/orders/me", authenticate, (req: AuthenticatedRequest, res) => {
  const mine = demoStore.orders.filter((o) => o.studentId === req.auth!.sub);
  res.json({ success: true, data: mine });
});

// ================= NOTIFICATIONS & CONTACT =================
apiRouter.get("/notifications", authenticate, (req: AuthenticatedRequest, res) => {
  const mine = demoStore.notifications.filter((n) => n.userId === req.auth!.sub);
  res.json({ success: true, data: mine });
});

apiRouter.post("/notifications/:id/read", authenticate, (req: AuthenticatedRequest, res) => {
  const notif = demoStore.notifications.find((n) => n.id === req.params.id && n.userId === req.auth!.sub);
  if (!notif) return res.status(404).json({ success: false, message: "Notification not found" });
  notif.read = true;
  res.json({ success: true, data: notif });
});

apiRouter.post("/contact", (req, res) => {
  const parsed = contactEnquirySchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, parsed.error.issues[0]?.message || "Invalid enquiry");

  const entry = {
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    ...parsed.data,
    createdAt: new Date().toISOString(),
  };
  demoStore.contactEnquiries.unshift(entry);
  res.status(201).json({ success: true, data: { enquiryId: entry.id, received: true } });
});

// ================= ADMIN & SUPER ADMIN =================
apiRouter.get("/admin/overview", authenticate, requireRole("ADMIN", "SUPER_ADMIN"), (_req, res) => {
  res.json({
    success: true,
    data: {
      totalStudents: demoStore.users.filter((u) => u.role === "STUDENT").length,
      totalFaculty: demoStore.faculty.length,
      totalCourses: demoStore.courses.length,
      totalEnrollments: demoStore.enrollments.length,
      totalOrders: demoStore.orders.length,
      auditLogs: demoStore.auditLogs.slice(0, 25),
    },
  });
});

apiRouter.get("/admin/users", authenticate, requireRole("ADMIN", "SUPER_ADMIN"), (_req, res) => {
  res.json({ success: true, data: demoStore.users.map(toPublicUser) });
});

apiRouter.post("/admin/courses", authenticate, requireRole("ADMIN", "SUPER_ADMIN"), (req: AuthenticatedRequest, res) => {
  const parsed = adminCreateCourseSchema.safeParse(req.body);
  if (!parsed.success) return badRequest(res, parsed.error.issues[0]?.message || "Invalid course data");

  const slug = parsed.data.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const created = {
    id: `course-${crypto.randomUUID().slice(0, 8)}`,
    slug,
    ...parsed.data,
    lectureCount: 0,
    testCount: 0,
    scholarshipNote: "Up to 90% Scholarship • Demo Fee",
    isDemoPricing: true,
    thumbnailUrl: "https://thehindguru.com/images/neet.jpg",
    facultyIds: [],
    outcomes: ["Structured Hind Guru Academy syllabus"],
    modules: [],
    published: true,
  };
  demoStore.courses.unshift(created);
  demoStore.auditLogs.unshift({
    id: `aud-${crypto.randomUUID().slice(0, 8)}`,
    actorId: req.auth!.sub,
    actorEmail: req.auth!.email,
    actorRole: req.auth!.role,
    action: "COURSE_CREATED",
    target: created.title,
    timestamp: new Date().toISOString(),
  });

  res.status(201).json({ success: true, data: created });
});
