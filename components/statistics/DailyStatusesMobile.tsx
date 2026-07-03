import { statusStyleCount } from "@/lib/helper/statusTasks";
import { IDailyStatistics } from "@/types/statistics";
import { format, isSameDay, parseISO } from "date-fns";

type Props = {
  daily: IDailyStatistics[];
};
export default function DailyStatusesMobile({ daily }: Props) {
  const formateDailyDate = (dateString: string) => {
    const date = parseISO(dateString);

    return {
      dayName: format(date, "EE"),
      shortDate: format(date, "d"),
    };
  };
  return (
    <div>
      <h1 className="text-main text-[18px] font-bold mb-4">calendar</h1>
      <div className="flex flex-col gap-4">
        {daily?.map((item, index) => {
          const isToday = isSameDay(parseISO(item?.day), new Date());
          const isEmpty = Object.keys(item?.statuses).length === 0;
          return (
            <div
              key={index}
              className={`flex items-center  gap-2  px-4 py-2   ${isToday ? "bg-[#FFFFFF] border border-l-6 border-l-primary  border-gray-200" : "bg-[#F1F3FF]"} rounded-sm`}
            >   
            

              <div className="flex flex-col gap-1">
                <span
                  className={` font-bold  ${isToday ? "text-primary text-[14px]" : "text-[#4F5F7B] text-[10px]"}`}
                >
                  {formateDailyDate(item.day).dayName}
                </span>

                <span
                  className={` font-bold  ${isToday ? "text-primary text-[19px]" : "text-main text-[16px]"}`}
                >
                  {formateDailyDate(item.day).shortDate}
                </span>
              </div>

              <div className="w-[1px] h-8 rounded-sm mx-6 bg-gray-200 text-gray-200"></div>

              <div className="flex-1">
                {isEmpty ? (
                  <div className="flex items-center justify-center gap-2 h-10 text-[#737685]">
                    <svg
                      width="15"
                      height="18"
                      viewBox="0 0 27 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10.05 25.05L7.95 22.95L11.4 19.5L7.95 16.05L10.05 13.95L13.5 17.4L16.95 13.95L19.05 16.05L15.6 19.5L19.05 22.95L16.95 25.05L13.5 21.6L10.05 25.05ZM3 30C2.175 30 1.46875 29.7062 0.88125 29.1187C0.29375 28.5312 0 27.825 0 27V6C0 5.175 0.29375 4.46875 0.88125 3.88125C1.46875 3.29375 2.175 3 3 3H4.5V0H7.5V3H19.5V0H22.5V3H24C24.825 3 25.5312 3.29375 26.1187 3.88125C26.7062 4.46875 27 5.175 27 6V27C27 27.825 26.7062 28.5312 26.1187 29.1187C25.5312 29.7062 24.825 30 24 30H3ZM3 27H24V12H3V27ZM3 9H24V6H3V9ZM3 9V6V9Z"
                        fill="#041B3C66"
                      />
                    </svg>
                    <span className="text-sm font-medium">No tasks</span>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    {Object.entries(item.statuses).map(([status, count], index) => (
                      <div
                        key={index}
                        className={`w-10 h-10 flex items-center justify-center rounded-sm ${
                          statusStyleCount[status as keyof typeof statusStyleCount]
                        }`}
                      >
                        <span className="text-[10px]">{count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {isToday && (
                <div className="bg-primary ml-auto text-white rounded-xl text-xs py-1 px-4">TODAY</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
