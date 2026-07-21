import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TaskCard } from "@/features/tasks/components/task-card"
import { TASK_STATUS_LABELS } from "@/features/tasks/types/task"
import type { Task, TaskStatus } from "@/features/tasks/types/task"
import { cn } from "@/lib/utils"

type TaskColumnProps = {
  status: TaskStatus
  tasks: Task[]
  onAdd: (status: TaskStatus) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export function TaskColumn({
  status,
  tasks,
  onAdd,
  onEdit,
  onDelete,
}: TaskColumnProps) {
  const droppable = useDroppable({ id: status })

  return (
    <section className="flex h-full min-h-[26rem] w-[19rem] shrink-0 flex-col rounded-lg border bg-muted/35 md:w-[21rem]">
      <header className="flex items-center justify-between gap-2 border-b p-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium">{TASK_STATUS_LABELS[status]}</h2>
          <Badge variant="secondary" className="rounded-md">
            {tasks.length}
          </Badge>
        </div>
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          onClick={() => onAdd(status)}
          aria-label={`Add task to ${TASK_STATUS_LABELS[status]}`}
        >
          <Plus />
        </Button>
      </header>
      <SortableContext
        id={status}
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div
          ref={droppable.setNodeRef}
          className={cn(
            "flex flex-1 flex-col gap-2 p-2 transition-colors",
            droppable.isOver && "bg-accent/50"
          )}
        >
          {tasks.length ? (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          ) : (
            <div className="grid flex-1 place-items-center rounded-lg border border-dashed bg-background/60 p-6 text-center text-sm text-muted-foreground transition-opacity">
              No tasks here yet
            </div>
          )}
        </div>
      </SortableContext>
    </section>
  )
}
