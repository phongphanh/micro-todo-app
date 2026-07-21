import type {
  CreateTaskInput,
  ReorderTasksInput,
  Task,
  TaskRepository,
  UpdateTaskInput,
} from "@/features/tasks/api/types"
import {
  getNextPosition,
  reorderTasks,
} from "@/features/tasks/utils/task-utils"

const STORAGE_KEY = "todo-app.tasks.v1"

const seedTasks: Task[] = [
  {
    id: "task-seed-1",
    title: "Draft launch checklist",
    description: "Capture owners, release notes, and rollback details.",
    status: "todo",
    priority: "high",
    position: 0,
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "task-seed-2",
    title: "Review onboarding flow",
    status: "in_progress",
    priority: "medium",
    position: 0,
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 6).toISOString(),
  },
  {
    id: "task-seed-3",
    title: "QA mobile Kanban interactions",
    description: "Verify drag handles, scrolling, and dialog sizing.",
    status: "review",
    priority: "urgent",
    position: 0,
    dueDate: new Date(Date.now() - 86400000).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: "task-seed-4",
    title: "Publish weekly summary",
    status: "completed",
    priority: "low",
    position: 0,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
]

function parseTasks(value: string | null): Task[] | null {
  if (!value) return null
  try {
    const data = JSON.parse(value)
    if (!Array.isArray(data)) return null
    return data.filter(isTask)
  } catch {
    return null
  }
}

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false
  const task = value as Partial<Task>
  return Boolean(
    task.id &&
    task.title &&
    task.status &&
    task.priority &&
    typeof task.position === "number" &&
    task.createdAt &&
    task.updatedAt
  )
}

function readTasks(): Task[] {
  if (typeof window === "undefined") return seedTasks
  const stored = parseTasks(window.localStorage.getItem(STORAGE_KEY))
  if (stored) return stored
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTasks))
  return seedTasks
}

function writeTasks(tasks: Task[]) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }
}

export const localTaskRepository: TaskRepository = {
  async getTasks() {
    return readTasks()
  },
  async createTask(input: CreateTaskInput) {
    const tasks = readTasks()
    const now = new Date().toISOString()
    const task: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      description: input.description || undefined,
      status: input.status,
      priority: input.priority,
      position: getNextPosition(tasks, input.status),
      dueDate: input.dueDate || undefined,
      createdAt: now,
      updatedAt: now,
    }
    writeTasks([...tasks, task])
    return task
  },
  async updateTask(id: string, input: UpdateTaskInput) {
    const tasks = readTasks()
    const task = tasks.find((item) => item.id === id)
    if (!task) throw new Error("Task not found.")
    const updated: Task = {
      ...task,
      ...input,
      description: input.description === "" ? undefined : input.description,
      dueDate: input.dueDate === "" ? undefined : input.dueDate,
      updatedAt: new Date().toISOString(),
    }
    writeTasks(tasks.map((item) => (item.id === id ? updated : item)))
    return updated
  },
  async deleteTask(id: string) {
    const tasks = readTasks()
    const target = tasks.find((task) => task.id === id)
    if (!target) return
    const remaining = tasks.filter((task) => task.id !== id)
    const reordered = remaining.map((task) =>
      task.status === target.status && task.position > target.position
        ? { ...task, position: task.position - 1 }
        : task
    )
    writeTasks(reordered)
  },
  async reorderTasks(input: ReorderTasksInput) {
    const next = reorderTasks(readTasks(), input)
    writeTasks(next)
    return next
  },
}
