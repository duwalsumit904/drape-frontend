import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  createEmployeeApi,
  deleteEmployeeApi,
  getEmployeesApi,
} from "../api/employee.api"
import type { ApiError, CreateEmployeeRequest } from "../types/employee.types"
import type { AxiosError } from "axios"

// ─── Query Keys ──────────────────────────────────────────────────────────────

export const employeeKeys = {
  all: ["employees"] as const,
  lists: () => [...employeeKeys.all, "list"] as const,
}

// ─── Get Employees ───────────────────────────────────────────────────────────

export const useEmployees = () => {
  return useQuery({
    queryKey: employeeKeys.lists(),
    queryFn: getEmployeesApi,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// ─── Create Employee ─────────────────────────────────────────────────────────

export const useCreateEmployee = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateEmployeeRequest) => createEmployeeApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: employeeKeys.lists() })
    },
    onError: (error: AxiosError<ApiError>) => {
      console.error("Create employee failed:", error.response?.data?.detail)
    },
  })
}

// ─── Delete Employee ─────────────────────────────────────────────────────────

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (userId: string) => deleteEmployeeApi(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: employeeKeys.lists() })
    },
    onError: (error: AxiosError<ApiError>) => {
      console.error("Delete employee failed:", error.response?.data?.detail)
    },
  })
}