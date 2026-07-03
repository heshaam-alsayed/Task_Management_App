export const statusConfig = [
  {
    status: "TO DO",
    dot: "bg-[#94A3B8]",
    count: "bg-[#E0E8FF] text-main",
  },
  {
    status: "IN PROGRESS",
    dot: "bg-primary",
    count: "bg-[#0052CC1A] text-primary",
  },
  {
    status: "BLOCKED",
    dot: "bg-[#BA1A1A]",
    count: "bg-[#FFDAD6] text-[#BA1A1A]",
  },
  {
    status: "IN REVIEW",
    dot: "bg-[#4F5F7B]",
    count: "bg-[#DCE6FF] text-[#4F5F7B]",
  },
  {
    status: "READY FOR QA",
    dot: "bg-[#7C3AED]",
    count: "bg-[#F3E8FF] text-[#7C3AED]",
  },
  {
    status: "REOPENED",
    dot: "bg-[#F59E0B]",
    count: "bg-[#FEF3C7] text-[#B45309]",
  },
  {
    status: "READY FOR PRODUCTION",
    dot: "bg-[#0891B2]",
    count: "bg-[#CFFAFE] text-[#0891B2]",
  },
  {
    status: "DONE",
    dot: "bg-[#16A34A]",
    count: "bg-[#DCFCE7] text-[#16A34A]",
  },
] as const;

export const statuses = [
  "TO_DO",
  "IN_PROGRESS",
  "BLOCKED",
  "IN_REVIEW",
  "READY_FOR_QA",
  "REOPENED",
  "READY_FOR_PRODUCTION",
  "DONE",
];
export const getStatusStyle = (status: string) => {
  return statusConfig.find((s) => s.status === status) || statusConfig[0];
};
export const statusStyleCount = {
  TO_DO: "bg-[#D7E2FF] text-[#3B5CCC] text-[11px] font-bold",

  IN_PROGRESS: "bg-[#0052CC] border-l-4 border-l-[#0052CC] text-[#FFFFF] text-[11px] font-bold",

  BLOCKED: "text-[#FFDAD6] bg-[#BA1A1A] text-[11px] font-bold",

  IN_REVIEW: "bg-[#FFF4E5] text-[#C2410C] text-[11px] font-bold",

  READY_FOR_QA: "bg-[#ECFEFF] text-[#0E7490] text-[11px] font-bold",

  REOPENED: "bg-[#F3E8FF] text-[#7C3AED] text-[11px] font-bold",

  READY_FOR_PRODUCTION: "bg-[#E8F8EF] text-[#166534] text-[11px] font-bold",

  DONE: "bg-[#82F9BE] text-main text-[11px] font-bold",
} as const;

export const STATUS_BACKGROUNDS = {
  TO_DO: "#D7E2FF",
  IN_PROGRESS: "#0052CC",
  BLOCKED: "#BA1A1A",

  IN_REVIEW: "#C2410C",
  READY_FOR_QA: "#0E7490",
  REOPENED: "#7C3AED",
  READY_FOR_PRODUCTION: "#166534",

  DONE: "#82F9BE",
} as const;
