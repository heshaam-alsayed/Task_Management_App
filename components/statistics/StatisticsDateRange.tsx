"use client";

import React, { useEffect, useRef, useState } from "react";
import LeftArrow from "../icons/LeftArrow";
import RightArrow from "../icons/RightArrow";
import { useClickOutside } from "@/customHooks/useClickOutside";
import { DayPicker, DateRange } from "@daypicker/react";
import "@daypicker/react/style.css";

import "./calendar.css";
import { differenceInCalendarDays, endOfWeek, format, parseISO, startOfWeek } from "date-fns";
import toast from "react-hot-toast";
import { useSearchParams } from "next/navigation";
import DateIcon from "../icons/DateIcon";

type Props = {
  updateQuery: (params: Record<string, string | null>) => void;
};
export default function StatisticsDateRange({ updateQuery }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();

  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const defaultRange = {
    from: startDate ? parseISO(startDate) : startOfWeek(new Date(), { weekStartsOn: 6 }),

    to: endDate ? parseISO(endDate) : endOfWeek(new Date(), { weekStartsOn: 6 }),
  };
  const [range, setRange] = useState<DateRange | undefined>(defaultRange);
  useClickOutside({ ref: wrapperRef, isOpen, setIsOpen });

  useEffect(() => {
    if (!startDate || !endDate) return;

    setRange({
      from: parseISO(startDate),
      to: parseISO(endDate),
    });
  }, [startDate, endDate]);

  const rangeLabel =
    range?.from && range?.to
      ? `${format(range.from, "MMM d")} - ${format(range.to, "MMM d, yyyy")}`
      : "Select date range";
  const MAX_RANGE = 7;
  const handleSelect = (selectedRange: DateRange | undefined) => {
    if (!selectedRange) return;

    if (!selectedRange.from || !selectedRange.to) {
      setRange(selectedRange);
      return;
    }

    const days = differenceInCalendarDays(selectedRange.to, selectedRange.from) + 1;

    if (days > MAX_RANGE) {
      toast.error(`You can't select more than ${MAX_RANGE} days`);
      return;
    }

    setRange(selectedRange);
  };

  const handleApplyRange = () => {
    if (!range?.from || !range?.to) {
      toast.error("Please select a valid date range");
      return;
    }

    const startDate = format(range.from, "yyyy-MM-dd");
    const endDate = format(range.to, "yyyy-MM-dd");
    updateQuery({
      startDate,
      endDate,
    });
    setIsOpen(false);
  };
  return (
    <div ref={wrapperRef} className="relative  ">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="
flex
w-full
items-center
justify-center
gap-3
md:w-auto
md:justify-start
md:bg-transparent
bg-[#F1F3FF]
max-md:py-2.5
max-md:px-3
max-md:rounded-md
max-md:border
max-md:border-gray-200
text-main
font-bold
text-[16px]
hover:cursor-pointer
"
      >
        <span className=" md:hidden">
          <DateIcon />
        </span>
        <span className="hidden md:block">
          <LeftArrow />
        </span>
        {rangeLabel}
        <span className="hidden md:block">
          <RightArrow />
        </span>
      </button>

      <div
        className={`
    absolute
    top-12
    md:top-14
    right-0
    md:-left-4
    z-50
    sm:w-[340px]
    md:w-[360px]
    rounded-md
    border
    border-gray-200
    bg-white
    shadow-lg
    transition-all
    duration-200
    ${
      isOpen
        ? "visible translate-y-0 scale-100 opacity-100"
        : "invisible -translate-y-2 scale-95 opacity-0"
    }
  `}
      >
        <DayPicker
          mode="range" 
          selected={range} 
          onSelect={handleSelect} 
          showOutsideDays 
          weekStartsOn={6} 
          classNames={{
            root: "rdp-root",
            month_caption: "rdp-month_caption",
            caption_label: "rdp-caption_label",
            button_previous: "rdp-button_previous",
            button_next: "rdp-button_next",
            chevron: "rdp-chevron",
            weekday: "rdp-weekday",
            month_grid: "rdp-month_grid",
            day: "rdp-day",
            day_button: "rdp-day_button",

            today: "rdp-today",
            range_start: "rdp-range_start",
            range_middle: "rdp-range_middle",
            range_end: "rdp-range_end",

            outside: "rdp-outside",
          }}
        />
        <div className="flex items-center gap-2 justify-center py-3 px-4 border-t border-t-[#C3C6D633] ">
          <button
            onClick={() => setIsOpen(false)}
            className="w-40 text-[#4F5F7B] hover:cursor-pointer font-normal"
          >
            cancel
          </button>
          <button onClick={handleApplyRange} className="btn-primary hover:cursor-pointer w-40">
            Apply Range
          </button>
        </div>
      </div>
    </div>
  );
}
