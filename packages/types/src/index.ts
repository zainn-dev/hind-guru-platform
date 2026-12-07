export type UserRole = "GUEST" | "STUDENT" | "FACULTY" | "ADMIN" | "SUPER_ADMIN";

export type ExamCategory = "NEET" | "IIT_JEE" | "FOUNDATION" | "CUET_CLAT" | "UPSC" | "BOARD" | "TEST_SERIES";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  verifiedEmail: boolean;
  targetExam?: ExamCategory;
  classLevel?: string;
  isDemo?: boolean;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresInSeconds: number;
}

export interface AuthSession {
  user: User;
  tokens: AuthTokens;
}

export interface FacultyProfile {
  id: string;
  name: string;
  subject: string;
  department?: string;
  employeeCode?: string;
  contactNumber?: string;
  qualification: string;
  experienceYears: number;
  bio: string;
  imageUrl: string;
  availability: string;
  ratingDemo?: number;
  assignedCourseIds: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  durationMinutes: number;
  videoProvider: "demo" | "hls" | "youtube";
  videoRef: string;
  notesTitle?: string;
  notesUrl?: string;
  isFreePreview: boolean;
  orderIndex: number;
}

export interface CourseModule {
  id: string;
  title: string;
  subject: string;
  orderIndex: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ExamCategory;
  batchLabel: string;
  classEligibility: string;
  durationLabel: string;
  lectureCount: number;
  testCount: number;
  priceInr: number | null;
  scholarshipNote: string;
  isDemoPricing: boolean;
  thumbnailUrl: string;
  facultyIds: string[];
  outcomes: string[];
  description: string;
  modules: CourseModule[];
  published: boolean;
}

export interface LiveClass {
  id: string;
  courseId: string;
  title: string;
  subject: string;
  topic: string;
  facultyId: string;
  facultyName: string;
  startsAt: string;
  durationMinutes: number;
  status: "LIVE" | "UPCOMING" | "RECORDED";
  meetingUrl: string;
  providerMode: "demo";
  isDemo: boolean;
}

export interface TestQuestion {
  id: string;
  testId: string;
  subject: string;
  prompt: string;
  type: "MCQ" | "NUMERICAL";
  options?: { id: string; label: string; text: string }[];
  correctOptionId?: string;
  correctNumerical?: number;
  explanation?: string;
  marks: number;
  negativeMarks: number;
}

export interface TestSeries {
  id: string;
  slug: string;
  title: string;
  category: ExamCategory;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  negativeMarking: number;
  instructions: string[];
  isDemo: boolean;
  published: boolean;
}

export interface TestAttempt {
  id: string;
  testId: string;
  studentId: string;
  startedAt: string;
  expiresAt: string;
  submittedAt?: string;
  status: "IN_PROGRESS" | "SUBMITTED" | "EXPIRED";
  answers: Record<string, string>;
  markedForReview: string[];
  score?: number;
  accuracyPercent?: number;
  correctCount?: number;
  incorrectCount?: number;
  unattemptedCount?: number;
}

export interface GuruShort {
  id: string;
  title: string;
  subject: string;
  category: ExamCategory;
  facultyId: string;
  facultyName: string;
  durationSeconds: number;
  thumbnailUrl: string;
  videoPreviewColor: string;
  caption: string;
  likes: number;
  views: number;
  isDemo: boolean;
}

export interface GuruAIMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  subject?: string;
  createdAt: string;
  providerMode: "demo" | "live";
}

export interface GuruAIConversation {
  id: string;
  studentId: string;
  title: string;
  subject: string;
  messages: GuruAIMessage[];
  updatedAt: string;
}

export interface ConnectMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  content: string;
  attachmentName?: string;
  read: boolean;
  createdAt: string;
}

export interface ConnectConversation {
  id: string;
  studentId: string;
  studentName: string;
  facultyId: string;
  facultyName: string;
  facultySubject: string;
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
}

export interface QuickMeetBooking {
  id: string;
  studentId: string;
  studentName: string;
  facultyId: string;
  facultyName: string;
  facultySubject: string;
  slotDate: string;
  slotTime: string;
  durationMinutes: number;
  topic: string;
  status: "CONFIRMED" | "RESCHEDULED" | "CANCELLED" | "COMPLETED";
  meetingRoomCode: string;
  providerMode: "demo";
  createdAt: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  orderId: string;
  status: "ACTIVE" | "PENDING" | "CANCELLED";
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  lastLessonId?: string;
  enrolledAt: string;
}

export interface PaymentOrder {
  id: string;
  studentId: string;
  courseId: string;
  courseTitle: string;
  amountInr: number;
  currency: "INR";
  status: "CREATED" | "PAID" | "FAILED" | "REFUNDED";
  gatewayMode: "demo_sandbox";
  receiptNumber: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: "LIVE_CLASS" | "ENROLLMENT" | "TEST" | "CONNECT" | "QUICK_MEET" | "ANNOUNCEMENT";
  read: boolean;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  actorId: string;
  actorEmail: string;
  actorRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    total?: number;
    page?: number;
    pageSize?: number;
    mode?: "demo" | "live";
  };
}
