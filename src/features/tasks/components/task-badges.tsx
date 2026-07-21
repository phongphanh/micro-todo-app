import { Badge } from "@/components/ui/badge"
import {
  TASK_PRIORITY_LABELS,
  TASK_STATUS_LABELS,
} from "@/features/tasks/types/task"
import type { TaskPriority, TaskStatus } from "@/features/tasks/types/task"
import { cn } from "@/lib/utils"

const priorityClassName: Record<TaskPriority, string> = {
  low: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  medium: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  high: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  urgent: "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <Badge
      variant="outline"
      className={cn("rounded-md", priorityClassName[priority])}
    >
      {TASK_PRIORITY_LABELS[priority]}
    </Badge>
  )
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <Badge variant="secondary" className="rounded-md">
      {TASK_STATUS_LABELS[status]}
    </Badge>
  )
}
