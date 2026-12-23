"use client";

import { MessagePage } from "@/components/dojo/MessagePage";

export default function ErrorPage({ error }: { error: Error & { digest?: string } }) {
  return (
    <MessagePage
      title="화면을 표시하지 못했습니다"
      text="저장된 기록은 그대로 있습니다. 페이지를 다시 불러오세요. 문제가 계속되면 아래 내용을 GitHub 이슈로 알려 주세요."
      english="Something went wrong. Your saved progress is untouched. Reload the page, and report the message below if it happens again."
    >
      <pre className="md-code">{error.message || error.digest}</pre>
      <button type="button" className="md-button strong" onClick={() => window.location.reload()}>
        다시 불러오기 / Reload
      </button>
    </MessagePage>
  );
}
