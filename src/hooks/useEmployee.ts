import { useState } from "react"

import { createEmployeeApi, getEmployeesApi } from "../api/employee.api"

import type {
    CreateEmployeeRequest,
    CreateEmployeeResponse,
    EmployeeResponse
} from "../types/employee.types"

  


export const useEmployee = () => {
    const [emp, setEmp] = useState<EmployeeResponse[]>([]);

    const [loading, setLoading] = useState(false)

    const [error, setError] = useState<string | null>(null);



    const createEmployee = async (
        data: CreateEmployeeRequest

    ): Promise<CreateEmployeeResponse> => {

        try {

            setLoading(true)
            setError("")

            const response =
                await createEmployeeApi(data)

            return response

        } catch (err: any) {

            setError(
                err.response?.data?.detail ||
                "Failed to create employee"
            )

            throw err

        } finally {

            setLoading(false)

        }
    }


  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getEmployeesApi();
      setEmp(data);
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };


    return {
        emp,
        createEmployee,
        fetchEmployees,
        loading,
        error
    }
}