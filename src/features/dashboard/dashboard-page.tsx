import { format } from "date-fns"
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Loader2,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import {
  PriorityBadge,
  StatusBadge,
} from "@/features/tasks/components/task-badges"
import { useTasks } from "@/features/tasks/hooks/use-tasks"
import { TASK_STATUSES, TASK_STATUS_LABELS } from "@/features/tasks/types/task"
import type { Task } from "@/features/tasks/types/task"
import { isTaskOverdue } from "@/features/tasks/utils/task-utils"

export function DashboardPage() {
  const { tasks, isLoading } = useTasks()
  const total = tasks.length
  const completed = tasks.filter((task) => task.status === "completed").length
  const todo = tasks.filter((task) => task.status === "todo").length
  const inProgress = tasks.filter(
    (task) => task.status === "in_progress"
  ).length
  const overdue = tasks.filter((task) => isTaskOverdue(task)).length
  const completion = total ? Math.round((completed / total) * 100) : 0
  const recent = [...tasks]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5)
  const upcoming = tasks
    .filter((task) => task.dueDate && task.status !== "completed")
    .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))
    .slice(0, 5)

  if (isLoading) {
    return (
      <div className="grid gap-4">
        <Skeleton className="h-16 rounded-lg" />
        <div className="grid gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="grid gap-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-normal">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          A quick read on workload, progress, and time-sensitive work.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={<ClipboardList />} label="Total tasks" value={total} />
        <StatCard icon={<Clock3 />} label="Todo" value={todo} />
        <StatCard icon={<Loader2 />} label="In progress" value={inProgress} />
        <StatCard icon={<CheckCircle2 />} label="Completed" value={completed} />
        <StatCard icon={<AlertTriangle />} label="Overdue" value={overdue} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Task Progress</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-muted-foreground">Completion</span>
                <span className="font-medium">{completion}%</span>
              </div>
              <Progress value={completion} />
            </div>
            <div className="grid gap-3">
              {TASK_STATUSES.map((status) => {
                const count = tasks.filter(
                  (task) => task.status === status
                ).length
                const percentage = total ? Math.round((count / total) * 100) : 0
                return (
                  <div key={status}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{TASK_STATUS_LABELS[status]}</span>
                      <span className="text-muted-foreground">
                        {count} tasks
                      </span>
                    </div>
                    <Progress value={percentage} />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <TaskList
              tasks={upcoming}
              empty="No upcoming due dates. The calendar is breathing."
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recently Updated</CardTitle>
        </CardHeader>
        <CardContent>
          <TaskList tasks={recent} empty="No task activity yet." showUpdated />
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: number
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div className="grid size-10 place-items-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-5">
          {icon}
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function TaskList({
  tasks,
  empty,
  showUpdated,
}: {
  tasks: Task[]
  empty: string
  showUpdated?: boolean
}) {
  if (!tasks.length) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
        {empty}
      </div>
    )
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">{task.title}</p>
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              {isTaskOverdue(task) && (
                <Badge variant="destructive">Overdue</Badge>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {showUpdated
                ? `Updated ${format(new Date(task.updatedAt), "MMM d, h:mm a")}`
                : task.dueDate
                  ? `Due ${format(new Date(task.dueDate), "MMM d, yyyy")}`
                  : "No due date"}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
