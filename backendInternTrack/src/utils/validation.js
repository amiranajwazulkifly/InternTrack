import { z } from "zod";

export const studentRegistrationSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),

  email: z.string().trim().email("Invalid email address"),

  password: z.string().min(8, "Password must contain at least 8 characters"),

  student_no: z.string().trim().min(1, "Student number is required"),

  programme: z.string().trim().min(1, "Programme is required"),

  faculty: z.string().trim().min(1, "Faculty is required"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address"),

  password: z.string().min(1, "Password is required"),
});

export const studentProfileSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),

  programme: z.string().trim().min(1, "Programme is required"),

  faculty: z.string().trim().min(1, "Faculty is required"),

  phone: z.string().trim().optional(),

  skills: z.string().trim().optional(),

  resume_url: z.string().trim().optional(),
});

export const companyProfileSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),

  company_name: z.string().trim().min(2, "Company name is required"),

  industry: z.string().trim().optional(),

  description: z.string().trim().optional(),

  address: z.string().trim().optional(),

  website: z.string().trim().optional(),

  phone: z.string().trim().optional(),
});

export const companyRegistrationSchema = z.object({
  name: z.string().trim().min(2),

  email: z.string().trim().email(),

  password: z.string().min(8),

  company_name: z.string().trim().min(2),

  industry: z.string().trim().optional(),
});

export const internshipSchema = z.object({
  title: z.string().trim().min(3, "Title must contain at least 3 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must contain at least 10 characters"),

  location: z.string().trim().optional(),

  allowance: z.number().nonnegative("Allowance cannot be negative").optional(),

  duration_months: z
    .number()
    .int()
    .positive("Duration must be greater than 0")
    .optional(),

  positions_available: z
    .number()
    .int()
    .positive("At least one position is required"),

  requirements: z.string().trim().optional(),

  application_deadline: z.string().optional(),

  start_date: z.string().optional(),

  end_date: z.string().optional(),

  status: z.enum(["draft", "open", "closed", "filled"]).optional(),
});

export const applicationSchema = z.object({
  internship_position_id: z.number().int().positive(),

  cover_letter: z.string().trim().optional(),
});

export const applicationStatusSchema = z.object({
  status: z.enum(["under_review", "accepted", "rejected"]),
});

export const placementSchema = z.object({
  application_id: z.number().int().positive("Application ID is required"),

  start_date: z.string().min(1, "Start date is required"),

  end_date: z.string().min(1, "End date is required"),
});

export const coordinatorRegistrationSchema = z.object({
  name: z.string().trim().min(2),

  email: z.string().trim().email(),

  password: z.string().min(8),

  staff_no: z.string().trim().min(1),

  department: z.string().trim().min(1),
});

export const userStatusSchema = z.object({
  status: z.enum(["active", "inactive"]),
});

export const coordinatorStudentQuerySchema = z
  .object({
    search: z.string().trim().max(100, "Search must contain 100 characters or fewer").optional(),
    status: z.enum(["active", "inactive"]).optional(),
  })
  .strict();

export const coordinatorCompanyQuerySchema = z
  .object({
    search: z.string().trim().max(100, "Search must contain 100 characters or fewer").optional(),
    status: z.enum(["pending", "approved", "rejected"]).optional(),
  })
  .strict();

export const coordinatorStudentUpdateSchema = z
  .object({
    name: z.string().trim().min(2, "Name must contain at least 2 characters").max(150),
    student_no: z.string().trim().min(1, "Student number is required").max(50),
    programme: z.string().trim().min(1, "Programme is required").max(150),
    faculty: z.string().trim().min(1, "Faculty is required").max(150),
    phone: z.string().trim().max(30).optional(),
    skills: z.string().trim().max(5000).optional(),
    resume_url: z
      .union([z.literal(""), z.string().trim().url("Resume URL must be a valid URL").max(2048)])
      .optional(),
  })
  .strict()
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one editable student field",
  });
