export type TaskStatus =
  | "TO_DO"
  | "IN_PROGRESS"
  | "BLOCKED"
  | "IN_REVIEW"
  | "READY_FOR_QA"
  | "REOPENED"
  | "READY_FOR_PRODUCTION"
  | "DONE";

export interface IStatisticsResponse {
  daily: IDailyStatistics[];
  totals: Record<TaskStatus, number>;
  total_tasks: number;
  done_tasks: number;
  overdue_tasks: number;
}

export interface IDailyStatistics {
  day: string;
  statuses: Partial<Record<TaskStatus, number>>;
}

export interface ITotalTasksPerProject {
  project_id: string
  project_name: string
  tasks_count: number
}

export type IStatusTotals = Partial<Record<TaskStatus, number>>;
