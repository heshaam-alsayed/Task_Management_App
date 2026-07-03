import { ITotalTasksPerProject } from "@/types/statistics";
import React from "react";

type Props = {
  totalTasks: ITotalTasksPerProject[];
};
export default function TotalTasksProject({ totalTasks }: Props) {
  return (
    <div className="bg-white rounded-lg px-4 py-10 h-full">
      <h1 className="text-main font-bold capitalize text-[18px]">all projects</h1>
      <div className="mt-5">
        {totalTasks?.map((project) => (
          <div key={project.project_id} className="flex items-center justify-between gap-4 ">
            <h2 className=" text-[#041B3CB2] text-[13px] font-bold capitalize">
              {project.project_name}
            </h2>
            <p className="text-main font-bold text-[12px]">{project.tasks_count} Tasks</p>
          </div>
        ))}
      </div>
    </div>
  );
}
