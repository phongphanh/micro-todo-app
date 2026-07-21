import { describe, expect, it } from "vitest"

import { taskFormSchema } from "@/features/tasks/schemas/task-schema"
import type { Task } from "@/features/tasks/types/task"
import {
  groupTasksByStatus,
  reorderTasks,
} from "@/features/tasks/utils/task-utils"
import { canTransitionTask } from "@/features/tasks/utils/workflow"

const baseTask = {
  priority: "medium",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
} satisfies Pick<Task, "priority" | "createdAt" | "updatedAt">

function task(id: string, status: Task["status"], position: number): Task {
  return {
    ...baseTask,
    id,
    title: id,
    status,
    position,
  }
}

describe("task workflow", () => {
  it("centralizes task transition validation", () => {
    expect(canTransitionTask("todo", "completed")).toBe(true)
  })
})

describe("task grouping", () => {
  it("groups and sorts tasks by status", () => {
    const grouped = groupTasksByStatus([
      task("b", "todo", 1),
      task("a", "todo", 0),
      task("c", "review", 0),
    ])

    expect(grouped.todo.map((item) => item.id)).toEqual(["a", "b"])
    expect(grouped.review.map((item) => item.id)).toEqual(["c"])
    expect(grouped.completed).toEqual([])
  })
})

describe("task reordering", () => {
  it("reorders inside one status column and recalculates positions", () => {
    const result = reorderTasks(
      [task("a", "todo", 0), task("b", "todo", 1), task("c", "todo", 2)],
      { activeId: "c", overId: "a", nextStatus: "todo" }
    )

    expect(
      result.filter((item) => item.status === "todo").map((item) => item.id)
    ).toEqual(["c", "a", "b"])
    expect(
      result
        .filter((item) => item.status === "todo")
        .map((item) => item.position)
    ).toEqual([0, 1, 2])
  })

  it("moves a task between columns and only recalculates affected positions", () => {
    const result = reorderTasks(
      [
        task("a", "todo", 0),
        task("b", "todo", 1),
        task("c", "review", 0),
        task("d", "completed", 4),
      ],
      { activeId: "b", overId: "c", nextStatus: "review" }
    )

    expect(
      result.filter((item) => item.status === "todo").map((item) => item.id)
    ).toEqual(["a"])
    expect(
      result.filter((item) => item.status === "review").map((item) => item.id)
    ).toEqual(["b", "c"])
    expect(result.find((item) => item.id === "d")?.position).toBe(4)
  })
})

describe("task form validation", () => {
  it("requires title and validates description length", () => {
    const result = taskFormSchema.safeParse({
      title: "",
      description: "x".repeat(501),
      status: "todo",
      priority: "medium",
      dueDate: "",
    })

    expect(result.success).toBe(false)
    expect(result.error?.issues.map((issue) => issue.path.join("."))).toContain(
      "title"
    )
    expect(result.error?.issues.map((issue) => issue.path.join("."))).toContain(
      "description"
    )
  })
})
