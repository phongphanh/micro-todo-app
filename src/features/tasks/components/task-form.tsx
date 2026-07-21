import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { taskFormSchema } from "@/features/tasks/schemas/task-schema"
import type { TaskFormValues } from "@/features/tasks/schemas/task-schema"
import {
  TASK_PRIORITIES,
  TASK_PRIORITY_LABELS,
  TASK_STATUSES,
  TASK_STATUS_LABELS,
} from "@/features/tasks/types/task"
import type { Task, TaskStatus } from "@/features/tasks/types/task"
import { cn } from "@/lib/utils"

type TaskFormProps = {
  task?: Task
  defaultStatus?: TaskStatus
  isSubmitting?: boolean
  onSubmit: (values: TaskFormValues) => Promise<void> | void
}

export function TaskForm({
  task,
  defaultStatus = "todo",
  isSubmitting,
  onSubmit,
}: TaskFormProps) {
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      status: task?.status ?? defaultStatus,
      priority: task?.priority ?? "medium",
      dueDate: task?.dueDate ?? "",
    },
  })
  const errors = form.formState.errors
  const dueDate = form.watch("dueDate")

  return (
    <form
      className="grid gap-4"
      onSubmit={form.handleSubmit((values) => onSubmit(values))}
    >
      <Field label="Title" error={errors.title?.message}>
        <Input
          aria-invalid={Boolean(errors.title)}
          placeholder="Write a clear task title"
          {...form.register("title")}
        />
      </Field>
      <Field label="Description" error={errors.description?.message}>
        <Textarea
          aria-invalid={Boolean(errors.description)}
          placeholder="Optional notes, links, or acceptance criteria"
          rows={4}
          {...form.register("description")}
        />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Status" error={errors.status?.message}>
          <Select
            value={form.watch("status")}
            onValueChange={(value) =>
              form.setValue("status", value as TaskFormValues["status"], {
                shouldValidate: true,
              })
            }
          >
            <SelectTrigger className="w-full">
              <span>{TASK_STATUS_LABELS[form.watch("status")]}</span>
            </SelectTrigger>
            <SelectContent>
              {TASK_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {TASK_STATUS_LABELS[status]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Priority" error={errors.priority?.message}>
          <Select
            value={form.watch("priority")}
            onValueChange={(value) =>
              form.setValue("priority", value as TaskFormValues["priority"], {
                shouldValidate: true,
              })
            }
          >
            <SelectTrigger className="w-full">
              <span>{TASK_PRIORITY_LABELS[form.watch("priority")]}</span>
            </SelectTrigger>
            <SelectContent>
              {TASK_PRIORITIES.map((priority) => (
                <SelectItem key={priority} value={priority}>
                  {TASK_PRIORITY_LABELS[priority]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <Field label="Due date" error={errors.dueDate?.message}>
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 justify-start"
                />
              }
            >
              <CalendarIcon />
              {dueDate
                ? format(new Date(dueDate), "MMM d, yyyy")
                : "Assign due date"}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={dueDate ? new Date(dueDate) : undefined}
                onSelect={(date) =>
                  form.setValue("dueDate", date?.toISOString() ?? "", {
                    shouldValidate: true,
                  })
                }
              />
            </PopoverContent>
          </Popover>
          <Button
            type="button"
            variant="ghost"
            disabled={!dueDate}
            onClick={() =>
              form.setValue("dueDate", "", { shouldValidate: true })
            }
          >
            Clear
          </Button>
        </div>
      </Field>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : task ? "Save changes" : "Create task"}
        </Button>
      </div>
    </form>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
      <span
        className={cn(
          "min-h-4 text-xs text-muted-foreground",
          error && "text-destructive"
        )}
      >
        {error}
      </span>
    </label>
  )
}
