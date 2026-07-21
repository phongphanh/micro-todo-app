import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { TaskForm } from "@/features/tasks/components/task-form"
import type { TaskFormValues } from "@/features/tasks/schemas/task-schema"
import type { Task, TaskStatus } from "@/features/tasks/types/task"

type TaskDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  task?: Task
  defaultStatus?: TaskStatus
  isSaving?: boolean
  onSubmit: (values: TaskFormValues) => Promise<void>
}

export function TaskDialog({
  open,
  onOpenChange,
  task,
  defaultStatus,
  isSaving,
  onSubmit,
}: TaskDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{task ? "Edit task" : "Create task"}</DialogTitle>
          <DialogDescription>
            {task
              ? "Update task details, status, priority, and due date."
              : "Add a task to the board with enough context to act on it."}
          </DialogDescription>
        </DialogHeader>
        <TaskForm
          task={task}
          defaultStatus={defaultStatus}
          isSubmitting={isSaving}
          onSubmit={async (values) => {
            await onSubmit(values)
            onOpenChange(false)
          }}
        />
      </DialogContent>
    </Dialog>
  )
}
