import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const STEPS: { title: string; description: string }[] = [
  {
    title: "할 일 추가",
    description:
      "상단 입력창에 내용을 적고 Enter를 누르면 목록에 추가됩니다. 빈 내용은 추가되지 않습니다.",
  },
  {
    title: "완료 표시",
    description:
      "항목 왼쪽 체크박스를 누르면 완료 처리되어 취소선이 그어집니다. 다시 누르면 되돌아갑니다.",
  },
  {
    title: "내용 수정",
    description:
      "항목 텍스트를 더블클릭하면 수정할 수 있습니다. Enter 또는 입력창 밖을 클릭하면 저장되고, Esc를 누르면 취소됩니다.",
  },
  {
    title: "삭제",
    description: "항목 오른쪽 휴지통 버튼을 누르면 해당 할 일이 삭제됩니다.",
  },
  {
    title: "필터로 보기",
    description:
      "전체 / 진행중 / 완료 탭으로 원하는 상태의 할 일만 골라 볼 수 있습니다.",
  },
  {
    title: "완료 항목 한 번에 지우기",
    description:
      "완료된 할 일이 있으면 나타나는 '완료 항목 지우기' 버튼으로 완료한 항목을 모두 삭제합니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        내 할 일로 돌아가기
      </Link>
      <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      <ol className="flex flex-col gap-5">
        {STEPS.map(({ title, description }, index) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-medium">{title}</h2>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  )
}
