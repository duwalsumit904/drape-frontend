import api from "./axios"
import {
  CreateEmployeeResponseSchema,
  EmployeeListSchema,
  type CreateEmployeeRequest,
  type CreateEmployeeResponse,
  type Employee,
} from "../types/employee.types"

// ─── Create Employee ─────────────────────────────────────────────────────────

export const createEmployeeApi = async (
  data: CreateEmployeeRequest
): Promise<CreateEmployeeResponse> => {
  const response = await api.post<CreateEmployeeResponse>(
    "/admin/employees",
    data
  )

  return CreateEmployeeResponseSchema.parse(response.data)
}

// ─── Get Employees ───────────────────────────────────────────────────────────

export const getEmployeesApi = async (): Promise<Employee[]> => {
  const response = await api.get<Employee[]>("/admin/employees")

  return EmployeeListSchema.parse(response.data)
}

// ─── Delete Employee ─────────────────────────────────────────────────────────

export const deleteEmployeeApi = async (userId: string): Promise<void> => {
  await api.delete(`/admin/employees/${userId}`)
}