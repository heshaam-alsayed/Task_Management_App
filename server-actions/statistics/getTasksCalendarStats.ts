"use server";
import { apiFetch } from "@/lib/api-client";
import { accessToken } from "@/lib/constant";
import { cookies } from "next/headers";

type FilteredBody = {
  p_start_date: string;
  p_end_date: string;
  p_project_id: string | null;
  p_status: string | null;
};
export const getTasksCalendarStatsAction = async (filteredBody: FilteredBody) => {
  try {
    const cookiesStore = await cookies();
    const token = cookiesStore.get(accessToken)?.value;

    if (!token) {
      return { success: false, error: "Unauthorized: missing access token" };
    }
    const response = await apiFetch({
      path: `/rest/v1/rpc/get_tasks_calendar_stats`,
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(filteredBody),
    });
    return { success: true, data: response.data };
  } catch (error: any) {
    return { success: false, error: error?.message || error || "Network or internal server error" };
  }
};
