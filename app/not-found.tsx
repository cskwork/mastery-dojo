import { MessagePage } from "@/components/dojo/MessagePage";

export default function NotFound() {
  return (
    <MessagePage title="페이지를 찾을 수 없습니다" text="주소가 바뀌었거나 잘못 입력되었습니다." english="This page does not exist." lead="404">
      {/* A plain link reloads the app, which works even when this page was served by a static host. */}
      <a className="md-button strong" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`}>
        홈으로 가기 / Go home
      </a>
    </MessagePage>
  );
}
