"use server";
import { apiFetch } from "@/lib/api-client";
import { accessToken } from "@/lib/constant";
import { cookies } from "next/headers";

type RequestMemberBody = {
  p_email: string;
  p_project_id: string;
  p_app_url: string;
  p_base_url: string;
};
export const AddProjectMemberAction = async (body: RequestMemberBody) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(accessToken)?.value;
    if (!token) {
      return { success: false, error: "Unauthorized: missing access token" };
    }
    const result = await apiFetch({
      path: `/rest/v1/rpc/invite_member`,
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
