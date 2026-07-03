"use client";
import React from "react";
import StatisticsDateRange from "./StatisticsDateRange";
import FilterProject from "./FilterProject";
import FilterStatuses from "./FilterStatuses";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useStatistics } from "@/hooks/useStatistics";

type Props = {
  updateQuery: (params: Record<string, string | null>) => void;
  statusesOptions: { value: string | null; label: string }[];
  projectsOptions: { value: string | null; label: string }[];
};
export default function StatisticsFilters({
  projectsOptions,
  statusesOptions,
  updateQuery,
}: Props) {
  return (
    <>
      <div className="md:bg-[#F1F3FF] hidden md:flex rounded-lg px-4 py-6 items-center justify-between gap-2 mt-4">
        <StatisticsDateRange updateQuery={updateQuery} />
        <div className="flex items-center gap-2">
          <FilterProject projectsOptions={projectsOptions} updateQuery={updateQuery} />
          <FilterStatuses statusesOptions={statusesOptions} updateQuery={updateQuery} />
        </div>
      </div>

      <div className="grid grid-cols-10 gap-3 mt-4 md:hidden max-sm:mt-14">
        <div className="col-span-10 sm:col-span-3">
          <FilterProject projectsOptions={projectsOptions} updateQuery={updateQuery} />
        </div>

        <div className="col-span-4 sm:col-span-3">
          <FilterStatuses statusesOptions={statusesOptions} updateQuery={updateQuery} />
        </div>

        <div className="col-span-6 sm:col-span-4">
          <StatisticsDateRange updateQuery={updateQuery} />
        </div>
      </div>
    </>
  );
}
