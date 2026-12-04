import { z } from "zod";

export const examCategorySchema = z.enum([
  "NEET",
  "IIT_JEE",
  "FOUNDATION",
  "CUET_CLAT",
  "UPSC",
  "BOARD",
  "TEST_SERIES",
]);

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{10,16}$/, "Enter a valid phone number")
    .optional()
    .or(z.literal("")),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72),
  targetExam: examCategorySchema.optional(),
  classLevel: z.string().trim().max(40).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(6),
  newPassword: z.string().min(8).max(72),
});

export const contactEnquirySchema = z.object({
  firstName: z.string().trim().min(2, "First name is required").max(60),
  lastName: z.string().trim().min(1, "Last name is required").max(60),
  email: z.string().trim().email("Valid email is required"),
  mobile: z.string().trim().min(10, "Valid mobile number is required").max(16),
  courseInterest: z.string().trim().max(80).optional(),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(1200),
});

export const guruAiPromptSchema = z.object({
  conversationId: z.string().optional(),
  subject: z.string().trim().min(2).max(50).default("General"),
  prompt: z.string().trim().min(2, "Enter a question for Guru AI").max(2000),
});

export const connectMessageSchema = z.object({
  facultyId: z.string().min(2),
  content: z.string().trim().min(1, "Message cannot be empty").max(1500),
  attachmentName: z.string().max(120).optional(),
});

export const quickMeetBookingSchema = z.object({
  facultyId: z.string().min(2),
  slotDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
  slotTime: z.string().min(3).max(20),
  durationMinutes: z.number().int().min(15).max(60).default(20),
  topic: z.string().trim().min(4, "Describe your doubt topic").max(300),
});

export const testAnswerSubmitSchema = z.object({
  answers: z.record(z.string(), z.string()),
  markedForReview: z.array(z.string()).default([]),
});

export const createOrderSchema = z.object({
  courseId: z.string().min(2),
});

export const verifyDemoPaymentSchema = z.object({
  orderId: z.string().min(2),
  outcome: z.enum(["PAID", "FAILED"]).default("PAID"),
});

export const adminCreateCourseSchema = z.object({
  title: z.string().trim().min(4).max(120),
  subtitle: z.string().trim().min(6).max(200),
  category: examCategorySchema,
  batchLabel: z.string().trim().min(2).max(60),
  classEligibility: z.string().trim().min(2).max(80),
  durationLabel: z.string().trim().min(2).max(60),
  priceInr: z.number().nonnegative().nullable().default(null),
  description: z.string().trim().min(10).max(2000),
});
