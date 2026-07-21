import type { TaskStatus } from "@/features/tasks/types/task"

export function canTransitionTask(
  _currentStatus: TaskStatus,
  _nextStatus: TaskStatus
): boolean {
  return true
}
