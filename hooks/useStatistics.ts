import { statuses } from "@/lib/helper/statusTasks";
import { getAllProjectsAction } from "@/server-actions/project/getAllProjects";
import { getTasksCalendarStatsAction } from "@/server-actions/statistics/getTasksCalendarStats";
import { getTotalTasksPerProjectAction } from "@/server-actions/statistics/getTotalTasksPerProject";
import { IStatisticsResponse, ITotalTasksPerProject } from "@/types/statistics";
import { endOfWeek, format, startOfWeek } from "date-fns";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

export const useStatistics = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingTotalTasks, setLoadingTotalTasks] = useState(true);

  const [projects, setProjects] = useState([]);
  const [statsData, setStatsData] = useState<IStatisticsResponse | null>(null);
  const [totalTasksData, setTotalTasksData] = useState<ITotalTasksPerProject[] | null>(null);

  const defaultStartDate = format(startOfWeek(new Date(), { weekStartsOn: 6 }), "yyyy-MM-dd");
  const defaultEndDate = format(endOfWeek(new Date(), { weekStartsOn: 6 }), "yyyy-MM-dd");

  const filters = {
    startDate: searchParams.get("startDate") || defaultStartDate,
    endDate: searchParams.get("endDate") || defaultEndDate,
    projectId: searchParams.get("projectId"),
    status: searchParams.get("status"),
  };

  console.log(filters.projectId);
  function updateQuery(params: Record<string, string | null>) {
    const currentURL = new URLSearchParams(searchParams.toString());

    Object.entries(params).forEach(([key, value]) => {
      if (value === null) {
        currentURL.delete(key);
      } else {
        currentURL.set(key, value);
      }
    });

    router.replace(`${pathname}?${currentURL.toString()}`, {
      scroll: false,
    });
  }

  const statusesOptions = useMemo(() => {
    const statusesOptions = statuses.map((status: any) => ({
      value: status,
      label: status.split("_").join(" "),
    }));

    statusesOptions.unshift({ value: null, label: "ALL STATUSES" });

    return statusesOptions;
  }, [statuses]);

  const getAllProjects = async () => {
    try {
      setLoadingProjects(true);
      const res = await getAllProjectsAction();
      if (!res.success) {
        toast.error(res.error || "Error in network or internal server error");
        return;
      }
      setProjects(res.data);
    } catch (error: any) {
      toast.error(error.message || "Error in network or internal server error");
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    getAllProjects();
  }, []);

  const projectsOptions = useMemo(() => {
    const projectsOptions = projects.map((project: any) => ({
      value: project.id,
      label: project.name,
    }));
    projectsOptions.unshift({ value: null, label: "All Projects" });

    return projectsOptions;
  }, [projects]);

  const fetchStatsData = async () => {
    try {
      if (!filters.startDate || !filters.endDate) {
        return;
      }
      setLoadingStats(true);
      const filteredBody = {
        p_start_date: filters.startDate,
        p_end_date: filters.endDate,
        p_project_id: filters.projectId || null,
        p_status: filters.status || null,
      };
      const result = await getTasksCalendarStatsAction(filteredBody);
      if (!result.success) {
        toast.error(result.error || "Error in network or internal server error");
        return;
      }
      setStatsData(result.data);
    } catch (error: any) {
      toast.error(error.message || "Error in network or internal server error");
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchTotalTasksProject = async () => {
    try {
      if (!filters.startDate || !filters.endDate) {
        return;
      }
      setLoadingTotalTasks(true);
      const filteredBody = {
        p_start_date: filters.startDate,
        p_end_date: filters.endDate,
      };
      const result = await getTotalTasksPerProjectAction(filteredBody);
      if (!result.success) {
        toast.error(result.error || "Error in network or internal server error");
        return;
      }
      setTotalTasksData(result.data);
    } catch (error: any) {
      toast.error(error.message || "Error in network or internal server error");
    } finally {
      setLoadingTotalTasks(false);
    }
  };

  useEffect(() => {
    fetchTotalTasksProject();
  }, [filters.startDate, filters.endDate]);

  useEffect(() => {
    fetchStatsData();
  }, [filters.endDate, filters.startDate, filters.projectId, filters.status]);
  return {
    updateQuery,
    statusesOptions,
    projectsOptions,
    fetchStatsData,
    statsData,
    loadingProjects,
    loadingStats,
    totalTasksData,
    loadingTotalTasks,
  };
};
