import { STATUS_BACKGROUNDS } from "@/lib/helper/statusTasks";
import { IStatusTotals } from "@/types/statistics";
import React from "react";

type Props = {
  totalTasks: number;
  totals: IStatusTotals;
};
export default function CircleChart({ totalTasks, totals }: Props) {
 
  if (!totals) return null;

  let currentPercentage = 0;

  const calculatePercentages = Object.entries(totals)
    .map(([status, count]) => {
      const percentage = (count / totalTasks) * 100;

      const start = currentPercentage;
      const end = currentPercentage + percentage;

      currentPercentage = end;

      const color = STATUS_BACKGROUNDS[status as keyof typeof STATUS_BACKGROUNDS] ?? "#000";

      return `${color} ${start}% ${end}%`;
    })
    .join(", ");
  const items = Object.entries(totals);
  console.log(calculatePercentages);
  return (
    <div className="bg-white rounded-lg px-4 py-10 ">
      <h1 className="text-main font-bold capitalize text-[18px]">tasks by status</h1>
      <div className="flex items-center justify-between gap-8 mt-10">
        <div
          className="relative size-30 md:size-40 lg:size-50 rounded-full flex items-center justify-center"
          style={{
            background: `conic-gradient(${calculatePercentages})`,
          }}
        >
          <div className=" size-20 md:size-28 lg:size-36 rounded-full bg-white flex flex-col items-center justify-center">
            <h1 className=" text-xl md:text-4xl lg:text-6xl font-bold">{totalTasks}</h1>
            <span className="text-gray-500 font-bold">TOTAL</span>
          </div>
        </div>

        <div className="flex-1 space-y-6">
          {items.map(([status, count]) => {
            const percentage = (count / totalTasks) * 100;
            const color = STATUS_BACKGROUNDS[status as keyof typeof STATUS_BACKGROUNDS];

            return (
              <div key={status} className="flex w-full  gap-2">
                <div
                  style={{ backgroundColor: color }}
                  className="size-3 rounded-full mt-auto"
                ></div>
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-[#041B3CB2] text-sm">
                      {status.replaceAll("_", " ")}
                    </span>

                    <span className="font-bold text-sm text-main" >
                      {count}
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
