import { z } from "zod"

import { TASK_PRIORITIES, TASK_STATUSES } from "@/features/tasks/types/task"

export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Task title is required.")
    .max(90, "Keep titles under 90 characters."),
  description: z
    .string()
    .trim()
    .max(500, "Keep descriptions under 500 characters.")
    .optional()
    .or(z.literal("")),
  status: z.enum(TASK_STATUSES),
  priority: z.enum(TASK_PRIORITIES),
  dueDate: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((value) => !value || !Number.isNaN(new Date(value).getTime()), {
      message: "Choose a valid due date.",
    }),
})

export type TaskFormValues = z.infer<typeof taskFormSchema>
