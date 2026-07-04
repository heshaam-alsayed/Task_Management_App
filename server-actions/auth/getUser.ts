"use server";

import { cookies } from "next/headers";
import { apiFetch } from "@/lib/api-client";
import { accessToken } from "@/lib/constant";

export async function getUserAction() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(accessToken)?.value;

    if (!token) {
      return { success: false, error: "No access token found" };
    }

    const res = await apiFetch({
      path: "/auth/v1/user",
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error?.message || error || "Failed to fetch user" };
  }
}