import { TASK_STATUSES } from "@/features/tasks/types/task"
import type {
  ReorderTasksInput,
  Task,
  TaskFilters,
  TaskStatus,
} from "@/features/tasks/types/task"
import { canTransitionTask } from "@/features/tasks/utils/workflow"

export function isTaskOverdue(task: Task, now = new Date()): boolean {
  if (!task.dueDate || task.status === "completed") return false
  const due = new Date(task.dueDate)
  due.setHours(23, 59, 59, 999)
  return due.getTime() < now.getTime()
}

export function groupTasksByStatus(tasks: Task[]): Record<TaskStatus, Task[]> {
  return TASK_STATUSES.reduce(
    (groups, status) => {
      groups[status] = tasks
        .filter((task) => task.status === status)
        .sort((a, b) => a.position - b.position)
      return groups
    },
    {} as Record<TaskStatus, Task[]>
  )
}

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const query = filters.search.trim().toLowerCase()
  const today = new Date()

  return tasks.filter((task) => {
    const matchesSearch =
      !query ||
      task.title.toLowerCase().includes(query) ||
      task.description?.toLowerCase().includes(query)
    const matchesStatus =
      filters.status === "all" || task.status === filters.status
    const matchesPriority =
      filters.priority === "all" || task.priority === filters.priority
    const matchesDue =
      filters.due === "all" ||
      (filters.due === "overdue" && isTaskOverdue(task, today)) ||
      (filters.due === "upcoming" &&
        Boolean(task.dueDate) &&
        !isTaskOverdue(task, today)) ||
      (filters.due === "none" && !task.dueDate)

    return matchesSearch && matchesStatus && matchesPriority && matchesDue
  })
}

export function getNextPosition(tasks: Task[], status: TaskStatus): number {
  const positions = tasks
    .filter((task) => task.status === status)
    .map((task) => task.position)
  return positions.length ? Math.max(...positions) + 1 : 0
}

export function reorderTasks(tasks: Task[], input: ReorderTasksInput): Task[] {
  const activeTask = tasks.find((task) => task.id === input.activeId)
  if (!activeTask || !canTransitionTask(activeTask.status, input.nextStatus)) {
    return tasks
  }

  const nextGroups = groupTasksByStatus(tasks)
  const source = nextGroups[activeTask.status].filter(
    (task) => task.id !== activeTask.id
  )
  const destination =
    activeTask.status === input.nextStatus
      ? source
      : nextGroups[input.nextStatus].filter((task) => task.id !== activeTask.id)

  const overIndex = input.overId
    ? destination.findIndex((task) => task.id === input.overId)
    : -1
  const insertIndex = overIndex >= 0 ? overIndex : destination.length
  const movedTask = {
    ...activeTask,
    status: input.nextStatus,
    updatedAt: new Date().toISOString(),
  }
  const nextDestination = [
    ...destination.slice(0, insertIndex),
    movedTask,
    ...destination.slice(insertIndex),
  ]

  const affectedStatuses = new Set<TaskStatus>([
    activeTask.status,
    input.nextStatus,
  ])

  const recalculated = TASK_STATUSES.flatMap((status) => {
    const column =
      status === activeTask.status && status !== input.nextStatus
        ? source
        : status === input.nextStatus
          ? nextDestination
          : nextGroups[status]

    return column.map((task, position) =>
      affectedStatuses.has(status) ? { ...task, position } : task
    )
  })

  return recalculated.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}
