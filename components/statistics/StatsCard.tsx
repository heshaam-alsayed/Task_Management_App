import React from "react";
import TasksIcon from "../icons/TasksIcon";
import CompletedTasksIcon from "../icons/CompletedTasksIcon";
import OverDueTasksIcon from "../icons/OverDueTasksIcon";

type Props = {
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
};
export default function StatsCard({ completedTasks, totalTasks, overdueTasks }: Props) {
  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: <TasksIcon />,
      bgColor: "bg-[#0052CC1A]",
      numColor: "text-main",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: <CompletedTasksIcon />,
      bgColor: "bg-[#0068441A]",
      numColor: "text-main",
    },
    {
      title: "overdue Tasks",
      value: overdueTasks,
      icon: <OverDueTasksIcon />,
      bgColor: "bg-[#FFDAD633]",
      numColor: "text-[#BA1A1A]",
    },
  ];
  return (
    <>
      <h2 className="font-bold text-[#4F5F7B] text-[12px] md:hidden mb-4 mt-6">QUICK OVERVIEW</h2>

      <div className="grid gap-4 grid-cols-3  mt-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-[#FFFFFF] rounded-lg p-3 md:p-6 flex-col-reverse max-sm:mt-auto flex sm:flex-row sm:items-center sm:justify-between gap-4 "
          >
            <div className="space-y-1">
              <span className="text-[#041B3C99] hidden md:block text-[12px] font-bold uppercase">
                {item.title}
              </span>
              <span className="text-[#041B3C99] md:hidden text-[12px] font-bold uppercase">
                {item.title.split(" ")[0]}
              </span>

              <h1 className={`${item.numColor} max-sm:mt-2 text-[25px] md:text-[30px] font-bold `}>
                {item.value}
              </h1>
            </div>
            <div
              className={`w-12 h-12 rounded-md flex items-center justify-center ${item.bgColor}`}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
