"use client";
import React from "react";
import StatisticsHeader from "./StatisticsHeader";
import StatisticsFilters from "./StatisticsFilters";
import StatsCard from "./StatsCard";
import { useStatistics } from "@/hooks/useStatistics";
import StatsCardSkeleton from "../skeleton/StatsCardSkeleton";
import DailyStatuses from "./DailyStatuses";
import StatisticsPageSkeleton from "../skeleton/StatisticsPageSkeleton";
import CircleChart from "./CircleChart";
import TotalTasksProject from "./TotalTasksProject";
import DailyStatusesMobile from "./DailyStatusesMobile";

export default function StatisticsMain() {
  const {
    updateQuery,
    statusesOptions,
    projectsOptions,
    statsData,
    loadingStats,
    totalTasksData,
    loadingTotalTasks,
  } = useStatistics();

 
  const isLoading = loadingStats || loadingTotalTasks;
  if (isLoading) return <StatisticsPageSkeleton />;
  return (
    <div className=" max-lg:px-2">
      <StatisticsHeader />
      <StatisticsFilters
        projectsOptions={projectsOptions}
        statusesOptions={statusesOptions}
        updateQuery={updateQuery}
      />

      <div>
        <StatsCard
          totalTasks={statsData?.total_tasks!!}
          completedTasks={statsData?.done_tasks!!}
          overdueTasks={statsData?.overdue_tasks!!}
        />

        <div className="md:block hidden">
          <DailyStatuses daily={statsData?.daily!!} />
        </div>
        <div className="md:hidden">
          <DailyStatusesMobile daily={statsData?.daily!!} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-12 items-stretch">
          <div className="sm:col-span-7 h-full">
            <CircleChart totalTasks={statsData?.total_tasks!!} totals={statsData?.totals!!} />
          </div>

          <div className="sm:col-span-5 h-full">
            <TotalTasksProject totalTasks={totalTasksData!!} />
          </div>
        </div>
      </div>
    </div>
  );
}
