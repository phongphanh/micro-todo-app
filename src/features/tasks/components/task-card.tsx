import { useState } from "react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { format } from "date-fns"
import {
  CalendarDays,
  GripVertical,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PriorityBadge } from "@/features/tasks/components/task-badges"
import type { Task } from "@/features/tasks/types/task"
import { isTaskOverdue } from "@/features/tasks/utils/task-utils"
import { cn } from "@/lib/utils"

type TaskCardProps = {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  dragDisabled?: boolean
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  dragDisabled,
}: TaskCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const sortable = useSortable({ id: task.id, disabled: dragDisabled })
  const overdue = isTaskOverdue(task)
  const style = {
    transform: CSS.Transform.toString(sortable.transform),
    transition: sortable.transition,
  }

  return (
    <>
      <article
        ref={sortable.setNodeRef}
        style={style}
        className={cn(
          "group rounded-lg border bg-card p-3 shadow-xs transition focus-within:ring-2 focus-within:ring-ring/40 hover:-translate-y-0.5 hover:shadow-sm",
          sortable.isDragging && "opacity-40"
        )}
      >
        <div className="flex items-start gap-2">
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  className="mt-0.5 rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
                  aria-label={`Drag ${task.title}`}
                  {...sortable.attributes}
                  {...sortable.listeners}
                />
              }
            >
              <GripVertical className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Drag task</TooltipContent>
          </Tooltip>
          <button
            type="button"
            className="min-w-0 flex-1 text-left"
            onClick={() => onEdit(task)}
          >
            <h3 className="line-clamp-2 text-sm font-medium">{task.title}</h3>
            {task.description && (
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                {task.description}
              </p>
            )}
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon-sm" />}
            >
              <MoreHorizontal />
              <span className="sr-only">Task actions</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(task)}>
                <Pencil />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setConfirmOpen(true)}
              >
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <PriorityBadge priority={task.priority} />
          {task.dueDate && (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-muted-foreground",
                overdue && "font-medium text-destructive"
              )}
            >
              <CalendarDays className="size-3.5" />
              {format(new Date(task.dueDate), "MMM d")}
              {overdue && " overdue"}
            </span>
          )}
        </div>
      </article>
      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this task?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes "{task.title}" from your board.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => onDelete(task.id)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
