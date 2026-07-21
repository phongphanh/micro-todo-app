import { Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select"
import {
  TASK_PRIORITIES,
  TASK_PRIORITY_LABELS,
  TASK_STATUSES,
  TASK_STATUS_LABELS,
} from "@/features/tasks/types/task"
import type { TaskFilters } from "@/features/tasks/types/task"

type TaskFiltersProps = {
  filters: TaskFilters
  onFiltersChange: (filters: TaskFilters) => void
  onClear: () => void
}

export function TaskFilters({
  filters,
  onFiltersChange,
  onClear,
}: TaskFiltersProps) {
  const update = <TKey extends keyof TaskFilters>(
    key: TKey,
    value: TaskFilters[TKey]
  ) => onFiltersChange({ ...filters, [key]: value })

  return (
    <div className="flex flex-col gap-2 rounded-lg border bg-card p-3 md:flex-row">
      <label className="relative min-w-0 flex-1">
        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <span className="sr-only">Search tasks</span>
        <Input
          className="pl-8"
          placeholder="Search tasks"
          value={filters.search}
          onChange={(event) => update("search", event.target.value)}
        />
      </label>
      <Select
        value={filters.status}
        onValueChange={(value) =>
          update("status", value as TaskFilters["status"])
        }
      >
        <SelectTrigger className="w-full md:w-40">
          <span>
            {filters.status === "all"
              ? "All statuses"
              : TASK_STATUS_LABELS[filters.status]}
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          {TASK_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {TASK_STATUS_LABELS[status]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={filters.priority}
        onValueChange={(value) =>
          update("priority", value as TaskFilters["priority"])
        }
      >
        <SelectTrigger className="w-full md:w-40">
          <span>
            {filters.priority === "all"
              ? "All priorities"
              : TASK_PRIORITY_LABELS[filters.priority]}
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All priorities</SelectItem>
          {TASK_PRIORITIES.map((priority) => (
            <SelectItem key={priority} value={priority}>
              {TASK_PRIORITY_LABELS[priority]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={filters.due}
        onValueChange={(value) => update("due", value as TaskFilters["due"])}
      >
        <SelectTrigger className="w-full md:w-36">
          <span>
            {filters.due === "all"
              ? "Any due date"
              : filters.due === "overdue"
                ? "Overdue"
                : filters.due === "upcoming"
                  ? "Upcoming"
                  : "No due date"}
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any due date</SelectItem>
          <SelectItem value="overdue">Overdue</SelectItem>
          <SelectItem value="upcoming">Upcoming</SelectItem>
          <SelectItem value="none">No due date</SelectItem>
        </SelectContent>
      </Select>
      <Button type="button" variant="outline" onClick={onClear}>
        <X />
        Clear
      </Button>
    </div>
  )
}
