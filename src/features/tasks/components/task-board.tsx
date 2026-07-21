import { useMemo, useState } from "react"
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core"
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable"

import { TaskColumn } from "@/features/tasks/components/task-column"
import { TaskDragOverlay } from "@/features/tasks/components/task-drag-overlay"
import { TASK_STATUSES } from "@/features/tasks/types/task"
import type {
  ReorderTasksInput,
  Task,
  TaskStatus,
} from "@/features/tasks/types/task"

type TaskBoardProps = {
  tasks: Task[]
  groupedTasks: Record<TaskStatus, Task[]>
  onAdd: (status: TaskStatus) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onReorder: (input: ReorderTasksInput) => void
}

export function TaskBoard({
  tasks,
  groupedTasks,
  onAdd,
  onEdit,
  onDelete,
  onReorder,
}: TaskBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )
  const taskById = useMemo(
    () => new Map(tasks.map((task) => [task.id, task])),
    [tasks]
  )
  const activeTask = activeId ? taskById.get(activeId) : undefined

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id))
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null)
    const activeTaskId = String(event.active.id)
    const overId = event.over?.id ? String(event.over.id) : undefined
    if (!overId || activeTaskId === overId) return

    const nextStatus = getStatusForOverId(overId, groupedTasks)
    if (!nextStatus) return

    onReorder({
      activeId: activeTaskId,
      overId: TASK_STATUSES.includes(overId as TaskStatus) ? undefined : overId,
      nextStatus,
    })
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="overflow-x-auto pb-3">
        <div className="flex min-w-max gap-3">
          {TASK_STATUSES.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={groupedTasks[status]}
              onAdd={onAdd}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </div>
      <TaskDragOverlay task={activeTask} />
    </DndContext>
  )
}

function getStatusForOverId(
  overId: string,
  groupedTasks: Record<TaskStatus, Task[]>
): TaskStatus | null {
  if (TASK_STATUSES.includes(overId as TaskStatus)) {
    return overId as TaskStatus
  }

  for (const status of TASK_STATUSES) {
    if (groupedTasks[status].some((task) => task.id === overId)) {
      return status
    }
  }

  return null
}
