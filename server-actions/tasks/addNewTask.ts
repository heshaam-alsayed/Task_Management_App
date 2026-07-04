"use server";

import { apiFetch } from "@/lib/api-client";
import { accessToken } from "@/lib/constant";
import { NewTaskFormData } from "@/schema/task.schema";
import { cookies } from "next/headers";

export const addNewTaskAction = async (body: NewTaskFormData) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(accessToken)?.value;
    if (!token) {
      return { success: false, error: "Unauthorized: missing access token" };
    }
    const result = await apiFetch({
      path: `/rest/v1/tasks`,
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    });

  
    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error?.message || error || "Network or internal server error" };
  }
};
