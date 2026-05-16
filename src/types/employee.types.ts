import { z } from "zod"

// ─── Zod Schemas ────────────────────────────────────────────────────────────

export const CreateEmployeeSchema = z.object({
  full_name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.string().min(1, "Role is required"),
  department: z.string().min(1, "Department is required"),
})

export const CreateEmployeeResponseSchema = z.object({
  message: z.string(),
  user_id: z.string(),
  email: z.string().email(),
  full_name: z.string(),
  role: z.string(),
  department: z.string(),
})

export const EmployeeSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  full_name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  role: z.string(),
  department: z.string().optional(),
  created_at: z.string().datetime(),
})

export const EmployeeListSchema = z.array(EmployeeSchema)

// ─── Inferred Types ──────────────────────────────────────────────────────────

export type CreateEmployeeRequest = z.infer<typeof CreateEmployeeSchema>
export type CreateEmployeeResponse = z.infer<typeof CreateEmployeeResponseSchema>
export type Employee = z.infer<typeof EmployeeSchema>

// ─── API Error ───────────────────────────────────────────────────────────────

export interface ApiError {
  detail: string
  status: number
}