import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { TodoApp } from "@/components/todo-app"

const BUTTON = "완료 항목 지우기"

function seed(todos: { id: string; text: string; completed: boolean }[]) {
  window.localStorage.setItem("todos", JSON.stringify(todos))
}

describe("완료 항목 지우기", () => {
  it("완료된 항목만 모두 지우고 미완료 항목은 남긴다", async () => {
    seed([
      { id: "1", text: "장보기", completed: true },
      { id: "2", text: "청소하기", completed: false },
      { id: "3", text: "운동하기", completed: true },
    ])
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.click(screen.getByRole("button", { name: BUTTON }))

    expect(
      screen.getAllByRole("listitem").map((li) => li.textContent)
    ).toEqual(["청소하기"])
    expect(
      JSON.parse(window.localStorage.getItem("todos") ?? "[]")
    ).toHaveLength(1)
  })

  it("완료된 항목이 없으면 버튼이 보이지 않는다", () => {
    seed([{ id: "1", text: "청소하기", completed: false }])
    render(<TodoApp />)

    expect(
      screen.queryByRole("button", { name: BUTTON })
    ).not.toBeInTheDocument()
  })

  it("지운 뒤에는 버튼이 사라진다", async () => {
    seed([{ id: "1", text: "장보기", completed: true }])
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.click(screen.getByRole("button", { name: BUTTON }))

    expect(
      screen.queryByRole("button", { name: BUTTON })
    ).not.toBeInTheDocument()
    expect(screen.getByText("할 일이 없습니다")).toBeInTheDocument()
  })
})
