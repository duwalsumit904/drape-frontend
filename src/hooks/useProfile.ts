import { useState, useEffect } from "react";
import { getLoggedCusomter, UpdateCustomer } from "@/api/auth.api";
import type { CustomerProfileResponse, CustomerUpdateResponse } from "@/types";

interface UseProfileReturn {
  profile: CustomerProfileResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updateProfile: (full_name: string, phone: string) => Promise<CustomerUpdateResponse | null>;
}

export function useProfile(): UseProfileReturn {
  const [profile, setProfile] = useState<CustomerProfileResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getLoggedCusomter();
      setProfile(data);
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (
    full_name: string,
    phone: string
  ): Promise<CustomerUpdateResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const data = await UpdateCustomer(full_name, phone);
      setProfile(prev => prev ? { ...prev, full_name, phone } : prev);
      return data;
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Failed to update profile");
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) fetchProfile();
  }, []);

  return { profile, loading, error, refetch: fetchProfile, updateProfile };
}