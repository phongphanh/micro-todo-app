import { useState } from "react"
import { Plus, RefreshCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { TaskBoard } from "@/features/tasks/components/task-board"
import { TaskDialog } from "@/features/tasks/components/task-dialog"
import { TaskFilters } from "@/features/tasks/components/task-filters"
import { useTasks } from "@/features/tasks/hooks/use-tasks"
import type { TaskFormValues } from "@/features/tasks/schemas/task-schema"
import type { Task, TaskStatus } from "@/features/tasks/types/task"

export function TasksPage() {
  const taskState = useTasks()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | undefined>()
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("todo")

  function openCreateDialog(status: TaskStatus = "todo") {
    setEditingTask(undefined)
    setDefaultStatus(status)
    setDialogOpen(true)
  }

  function openEditDialog(task: Task) {
    setEditingTask(task)
    setDefaultStatus(task.status)
    setDialogOpen(true)
  }

  async function handleSubmit(values: TaskFormValues) {
    if (editingTask) {
      await taskState.updateTask(editingTask.id, values)
      return
    }
    await taskState.createTask(values)
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">Tasks</h1>
          <p className="text-sm text-muted-foreground">
            Plan, prioritize, and move work from todo to done.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={taskState.reload}>
            <RefreshCcw />
            Refresh
          </Button>
          <Button onClick={() => openCreateDialog()}>
            <Plus />
            New task
          </Button>
        </div>
      </div>

      <TaskFilters
        filters={taskState.filters}
        onFiltersChange={taskState.setFilters}
        onClear={taskState.clearFilters}
      />

      {taskState.error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {taskState.error}
        </div>
      )}

      {taskState.isLoading ? (
        <div className="grid gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-[26rem] rounded-lg" />
          ))}
        </div>
      ) : (
        <TaskBoard
          tasks={taskState.filteredTasks}
          groupedTasks={taskState.groupedTasks}
          onAdd={openCreateDialog}
          onEdit={openEditDialog}
          onDelete={taskState.deleteTask}
          onReorder={taskState.reorder}
        />
      )}

      <TaskDialog
        key={editingTask?.id ?? defaultStatus}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        defaultStatus={defaultStatus}
        isSaving={taskState.isSaving}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
