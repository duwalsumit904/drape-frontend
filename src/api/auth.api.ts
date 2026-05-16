import { email } from "zod";
import api from "./axios";

import type {
  LoginResponse,
  User,CustomerProfileResponse
} from "@/types";
import type { CustomerRegisterResponse, CustomerUpdateResponse } from "../types/auth.types";

export const loginApi = async (
  email: string,
  password: string,
): Promise<LoginResponse> => {

  const formData = new URLSearchParams();

  formData.append("username", email);
  formData.append("password", password);

  const response = await api.post<LoginResponse>(
    "/auth/login",
    formData,
    {
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
    }
  );

  return response.data;
};

export const getMeApi = async (): Promise<User> => {

  const response = await api.get<User>("/auth/me");

  return response.data;
};

export const logoutApi = async (
  refresh_token: string
) => {

  const response = await api.post(
    "/auth/logout",
    {
      refresh_token,
    }
  );

  return response.data;
};

export const getLoggedCusomter = async (): Promise<CustomerProfileResponse> =>{

    const response = await api.get<CustomerProfileResponse>("/profile")
    return response.data
  }



export const registerApi = async (
    email: string,
    password: string,
    full_name: string,
    phone?: string
): Promise<CustomerRegisterResponse> => {

    const response =
        await api.post<CustomerRegisterResponse>(
            "/auth/register",
            {
                email,
                password,
                full_name,
                phone,
            }
        )

    return response.data
  }


  export const UpdateCustomer = async (
    full_name: string,
    phone:string
  ):Promise<CustomerUpdateResponse> =>{
    const response = await api.patch<CustomerUpdateResponse> (
      "/profile/update", {
        full_name,
        phone
      }
    )


    return response.data


  }