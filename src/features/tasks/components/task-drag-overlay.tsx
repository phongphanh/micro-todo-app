import { DragOverlay } from "@dnd-kit/core"

import { PriorityBadge } from "@/features/tasks/components/task-badges"
import type { Task } from "@/features/tasks/types/task"

export function TaskDragOverlay({ task }: { task?: Task }) {
  return (
    <DragOverlay>
      {task ? (
        <article className="w-[19rem] rotate-1 rounded-lg border bg-card p-3 shadow-lg">
          <h3 className="line-clamp-2 text-sm font-medium">{task.title}</h3>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {task.description}
            </p>
          )}
          <div className="mt-3">
            <PriorityBadge priority={task.priority} />
          </div>
        </article>
      ) : null}
    </DragOverlay>
  )
}
