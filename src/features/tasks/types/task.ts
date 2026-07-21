export const TASK_STATUSES = [
  "todo",
  "in_progress",
  "review",
  "completed",
] as const

export const TASK_PRIORITIES = ["low", "medium", "high", "urgent"] as const

export type TaskStatus = (typeof TASK_STATUSES)[number]
export type TaskPriority = (typeof TASK_PRIORITIES)[number]

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  position: number
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export type CreateTaskInput = {
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string
}

export type UpdateTaskInput = Partial<CreateTaskInput>

export type ReorderTasksInput = {
  activeId: string
  overId?: string
  nextStatus: TaskStatus
}

export type TaskFilters = {
  search: string
  status: "all" | TaskStatus
  priority: "all" | TaskPriority
  due: "all" | "overdue" | "upcoming" | "none"
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "Todo",
  in_progress: "In Progress",
  review: "Review",
  completed: "Completed",
}

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  urgent: "Urgent",
}
