import type {
  ApiResponse,
  AppNotification,
  AuditLogEntry,
  AuthSession,
  ConnectConversation,
  ConnectMessage,
  Course,
  Enrollment,
  FacultyProfile,
  GuruAIConversation,
  GuruShort,
  LiveClass,
  PaymentOrder,
  QuickMeetBooking,
  TestAttempt,
  TestQuestion,
  TestSeries,
  User,
} from "@hind-guru/types";

export interface ApiClientConfig {
  baseUrl: string;
  getAccessToken?: () => string | null | Promise<string | null>;
}

export class ApiClientError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export function createHindGuruClient(config: ApiClientConfig) {
  async function request<T>(path: string, init: RequestInit = {}): Promise<ApiResponse<T>> {
    const token = config.getAccessToken ? await config.getAccessToken() : null;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(init.headers as Record<string, string> | undefined),
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${config.baseUrl.replace(/\/$/, "")}${path}`, {
      ...init,
      headers,
    });

    const json = (await res.json()) as ApiResponse<T> & { error?: string };
    if (!res.ok || !json.success) {
      throw new ApiClientError(json.message || json.error || `Request failed (${res.status})`, res.status);
    }
    return json;
  }

  return {
    health: () => request<{ status: string; mode: string; timestamp: string }>("/health"),

    auth: {
      login: (body: { email: string; password: string }) =>
        request<AuthSession>("/auth/login", { method: "POST", body: JSON.stringify(body) }),
      register: (body: {
        name: string;
        email: string;
        password: string;
        phone?: string;
        targetExam?: string;
        classLevel?: string;
      }) => request<AuthSession>("/auth/register", { method: "POST", body: JSON.stringify(body) }),
      me: () => request<User>("/auth/me"),
      refresh: (refreshToken: string) =>
        request<AuthSession>("/auth/refresh", { method: "POST", body: JSON.stringify({ refreshToken }) }),
      forgotPassword: (email: string) =>
        request<{ resetRequested: boolean; demoHint: string }>("/auth/forgot-password", {
          method: "POST",
          body: JSON.stringify({ email }),
        }),
    },

    courses: {
      list: (params?: { category?: string; search?: string; sort?: string }) => {
        const qs = new URLSearchParams();
        if (params?.category) qs.set("category", params.category);
        if (params?.search) qs.set("search", params.search);
        if (params?.sort) qs.set("sort", params.sort);
        const query = qs.toString();
        return request<Course[]>(`/courses${query ? `?${query}` : ""}`);
      },
      bySlug: (slug: string) => request<Course>(`/courses/${encodeURIComponent(slug)}`),
    },

    faculty: {
      list: () => request<FacultyProfile[]>("/faculty"),
      byId: (id: string) => request<FacultyProfile>(`/faculty/${encodeURIComponent(id)}`),
    },

    liveClasses: {
      list: () => request<LiveClass[]>("/live-classes"),
    },

    tests: {
      list: () => request<TestSeries[]>("/tests"),
      bySlug: (slug: string) =>
        request<{ test: TestSeries; questions: TestQuestion[] }>(`/tests/${encodeURIComponent(slug)}`),
      startAttempt: (testId: string) =>
        request<{ attempt: TestAttempt; questions: TestQuestion[] }>(`/tests/${encodeURIComponent(testId)}/attempts`, {
          method: "POST",
        }),
      submitAttempt: (
        attemptId: string,
        body: { answers: Record<string, string>; markedForReview?: string[] }
      ) =>
        request<{ attempt: TestAttempt; breakdown: Array<{ questionId: string; isCorrect: boolean; explanation?: string }> }>(
          `/tests/attempts/${encodeURIComponent(attemptId)}/submit`,
          { method: "POST", body: JSON.stringify(body) }
        ),
      myAttempts: () => request<TestAttempt[]>("/tests/attempts/me"),
    },

    guruAi: {
      listConversations: () => request<GuruAIConversation[]>("/guru-ai/conversations"),
      ask: (body: { conversationId?: string; subject: string; prompt: string }) =>
        request<GuruAIConversation>("/guru-ai/chat", { method: "POST", body: JSON.stringify(body) }),
    },

    shorts: {
      list: (category?: string) =>
        request<GuruShort[]>(`/shorts${category ? `?category=${encodeURIComponent(category)}` : ""}`),
      toggleLike: (id: string) => request<GuruShort>(`/shorts/${encodeURIComponent(id)}/like`, { method: "POST" }),
    },

    connect: {
      conversations: () => request<ConnectConversation[]>("/connect/conversations"),
      messages: (conversationId: string) =>
        request<ConnectMessage[]>(`/connect/conversations/${encodeURIComponent(conversationId)}/messages`),
      send: (body: { facultyId: string; content: string; attachmentName?: string }) =>
        request<{ conversation: ConnectConversation; message: ConnectMessage }>("/connect/messages", {
          method: "POST",
          body: JSON.stringify(body),
        }),
    },

    quickMeet: {
      list: () => request<QuickMeetBooking[]>("/quick-meet/bookings"),
      book: (body: {
        facultyId: string;
        slotDate: string;
        slotTime: string;
        durationMinutes: number;
        topic: string;
      }) => request<QuickMeetBooking>("/quick-meet/bookings", { method: "POST", body: JSON.stringify(body) }),
      cancel: (id: string) =>
        request<QuickMeetBooking>(`/quick-meet/bookings/${encodeURIComponent(id)}/cancel`, { method: "POST" }),
    },

    enrollments: {
      mine: () => request<Enrollment[]>("/enrollments/me"),
      markLessonComplete: (enrollmentId: string, lessonId: string) =>
        request<Enrollment>(`/enrollments/${encodeURIComponent(enrollmentId)}/lessons/${encodeURIComponent(lessonId)}/complete`, {
          method: "POST",
        }),
      toggleBookmark: (enrollmentId: string, lessonId: string) =>
        request<Enrollment>(`/enrollments/${encodeURIComponent(enrollmentId)}/lessons/${encodeURIComponent(lessonId)}/bookmark`, {
          method: "POST",
        }),
    },

    payments: {
      createOrder: (courseId: string) =>
        request<PaymentOrder>("/payments/orders", { method: "POST", body: JSON.stringify({ courseId }) }),
      verifyDemo: (orderId: string, outcome: "PAID" | "FAILED" = "PAID") =>
        request<{ order: PaymentOrder; enrollment?: Enrollment }>("/payments/verify-demo", {
          method: "POST",
          body: JSON.stringify({ orderId, outcome }),
        }),
      myOrders: () => request<PaymentOrder[]>("/payments/orders/me"),
    },

    notifications: {
      list: () => request<AppNotification[]>("/notifications"),
      markRead: (id: string) =>
        request<AppNotification>(`/notifications/${encodeURIComponent(id)}/read`, { method: "POST" }),
    },

    contact: {
      submit: (body: {
        firstName: string;
        lastName: string;
        email: string;
        mobile: string;
        courseInterest?: string;
        message: string;
      }) => request<{ enquiryId: string; received: boolean }>("/contact", { method: "POST", body: JSON.stringify(body) }),
    },

    admin: {
      overview: () =>
        request<{
          totalStudents: number;
          totalFaculty: number;
          totalCourses: number;
          totalEnrollments: number;
          totalOrders: number;
          auditLogs: AuditLogEntry[];
        }>("/admin/overview"),
      users: () => request<User[]>("/admin/users"),
      createCourse: (body: {
        title: string;
        subtitle: string;
        category: string;
        batchLabel: string;
        classEligibility: string;
        durationLabel: string;
        priceInr: number | null;
        description: string;
      }) => request<Course>("/admin/courses", { method: "POST", body: JSON.stringify(body) }),
    },
  };
}
