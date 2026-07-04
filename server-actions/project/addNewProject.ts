"use server";

import { ProjectFormData } from "@/hooks/useProjectForm";
import { apiFetch } from "@/lib/api-client";
import { accessToken } from "@/lib/constant";
import { cookies } from "next/headers";

export default async function addNewProjectAction(
  projectFormData: ProjectFormData,
) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(accessToken)?.value;

    if (!token) {
      return { success: false, error: "Unauthorized: missing access token" };
    }

    const res = await apiFetch({
      method: "POST",
      path: "/rest/v1/projects",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(projectFormData),
    });

    return { success: true, data: res.data };
  } catch (error: any) {
    return { success: false, error: error?.message || error || "Network or internal server error" };
  }
}
