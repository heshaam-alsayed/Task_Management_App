import { IDailyStatistics } from "@/types/statistics";
import { format, isSameDay, parseISO } from "date-fns";
import React from "react";
import NoTasksIcon from "../icons/NoTasksIcon";
import { statusStyleCount } from "@/lib/helper/statusTasks";

type Props = {
  daily: IDailyStatistics[];
};

export default function DailyStatuses({ daily }: Props) {
  const formateDailyDate = (dateString: string) => {
    const date = parseISO(dateString);

    return {
      dayName: format(date, "EEEE"),
      shortDate: format(date, "d MMM"),
    };
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-7 gap-3 mt-8">
      {daily?.map((item, index) => {
        const isToday = isSameDay(parseISO(item?.day), new Date());
        const isEmpty = Object.keys(item?.statuses).length === 0;

        return (
          <div
            key={index}
            className={`
              bg-white
              rounded-lg
              py-6
              px-2
              min-h-[450px]
              relative
              flex
              flex-col
              ${isToday ? "border-2 border-primary shadow-sm" : "border border-transparent"}
            `}
          >
            {isToday && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-6 py-1 text-[11px] font-bold uppercase text-white">
                Today
              </div>
            )}
            <div className="flex flex-col gap-2">
              <span
                className={` ${isToday ? "text-primary text-[13px]" : "text-[#041B3C66] text-[11px]"} font-bold uppercase  `}
              >
                {formateDailyDate(item.day).dayName}
              </span>

              <span
                className={`${isEmpty ? "opacity-60" : ""}  ${isToday ? "text-[20px]" : "text-[18px] "} font-bold text-main`}
              >
                {formateDailyDate(item.day).shortDate}
              </span>
            </div>

            {isEmpty ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4">
                <NoTasksIcon />

                <span className="text-[#041B3C66] text-[11px] font-bold">No Tasks</span>
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                {Object.entries(item.statuses).map(([status, count]) => (
                  <div
                    key={status}
                    className={`
                      ${statusStyleCount[status as keyof typeof statusStyleCount]}
                      flex items-center justify-between
                      rounded-sm
                      px-2
                      py-3
                    `}
                  >
                    <span>{status.replaceAll("_", " ")}</span>

                    <span className="text-[13px] font-bold text-main">{count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
