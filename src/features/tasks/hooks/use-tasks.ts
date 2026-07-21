import { useCallback, useEffect, useMemo, useState } from "react"
import { toast } from "sonner"

import { localTaskRepository } from "@/features/tasks/api/task-repository"
import type {
  CreateTaskInput,
  ReorderTasksInput,
  Task,
  TaskFilters,
  UpdateTaskInput,
} from "@/features/tasks/types/task"
import {
  filterTasks,
  groupTasksByStatus,
  reorderTasks as reorderTaskCollection,
} from "@/features/tasks/utils/task-utils"

const defaultFilters: TaskFilters = {
  search: "",
  status: "all",
  priority: "all",
  due: "all",
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filters, setFilters] = useState<TaskFilters>(defaultFilters)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadTasks = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      setTasks(await localTaskRepository.getTasks())
    } catch {
      setError("Tasks could not be loaded.")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadTasks()
  }, [loadTasks])

  const createTask = useCallback(async (input: CreateTaskInput) => {
    setIsSaving(true)
    try {
      const task = await localTaskRepository.createTask(input)
      setTasks((current) => [...current, task])
      toast.success("Task created")
      return task
    } catch {
      toast.error("Task could not be created")
      throw new Error("Task could not be created.")
    } finally {
      setIsSaving(false)
    }
  }, [])

  const updateTask = useCallback(
    async (id: string, input: UpdateTaskInput) => {
      const previous = tasks
      setIsSaving(true)
      setTasks((current) =>
        current.map((task) =>
          task.id === id
            ? { ...task, ...input, updatedAt: new Date().toISOString() }
            : task
        )
      )
      try {
        const updated = await localTaskRepository.updateTask(id, input)
        setTasks((current) =>
          current.map((task) => (task.id === id ? updated : task))
        )
        toast.success("Task updated")
        return updated
      } catch {
        setTasks(previous)
        toast.error("Update failed. Your task was restored.")
        throw new Error("Task could not be updated.")
      } finally {
        setIsSaving(false)
      }
    },
    [tasks]
  )

  const deleteTask = useCallback(
    async (id: string) => {
      const previous = tasks
      setIsSaving(true)
      setTasks((current) => current.filter((task) => task.id !== id))
      try {
        await localTaskRepository.deleteTask(id)
        toast.success("Task deleted")
        setTasks(await localTaskRepository.getTasks())
      } catch {
        setTasks(previous)
        toast.error("Delete failed. Your task was restored.")
        throw new Error("Task could not be deleted.")
      } finally {
        setIsSaving(false)
      }
    },
    [tasks]
  )

  const reorder = useCallback(
    async (input: ReorderTasksInput) => {
      const previous = tasks
      const optimistic = reorderTaskCollection(tasks, input)
      setTasks(optimistic)
      try {
        const persisted = await localTaskRepository.reorderTasks(input)
        setTasks(persisted)
      } catch {
        setTasks(previous)
        toast.error("Move failed. Your board was restored.")
      }
    },
    [tasks]
  )

  const filteredTasks = useMemo(
    () => filterTasks(tasks, filters),
    [filters, tasks]
  )
  const groupedTasks = useMemo(
    () => groupTasksByStatus(filteredTasks),
    [filteredTasks]
  )

  return {
    tasks,
    filteredTasks,
    groupedTasks,
    filters,
    setFilters,
    clearFilters: () => setFilters(defaultFilters),
    isLoading,
    isSaving,
    error,
    reload: loadTasks,
    createTask,
    updateTask,
    deleteTask,
    reorder,
  }
}
