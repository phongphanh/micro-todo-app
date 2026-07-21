import type {
  CreateTaskInput,
  ReorderTasksInput,
  Task,
  UpdateTaskInput,
} from "@/features/tasks/types/task"

export type { CreateTaskInput, ReorderTasksInput, Task, UpdateTaskInput }

export interface TaskRepository {
  getTasks: () => Promise<Task[]>
  createTask: (input: CreateTaskInput) => Promise<Task>
  updateTask: (id: string, input: UpdateTaskInput) => Promise<Task>
  deleteTask: (id: string) => Promise<void>
  reorderTasks: (input: ReorderTasksInput) => Promise<Task[]>
}
