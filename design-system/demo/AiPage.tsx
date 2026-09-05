import { useState } from "react";
import { AiPromptPage, ChatMessageData } from "../src";

let idSeq = 0;
const nextId = () => `m${++idSeq}`;

const CANNED_REPLIES = [
  "말씀하신 내용을 확인했습니다. 관련 데이터를 정리해서 요약해드릴게요.",
  "네, 도와드릴게요. 조금 더 구체적인 기간이나 조건을 알려주시면 더 정확하게 답변드릴 수 있어요.",
  "해당 업무는 회원 관리 화면의 필터 기능을 사용하시면 됩니다. 추가로 자동화가 필요하시면 말씀해주세요.",
];

export function AiPage() {
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [pending, setPending] = useState(false);

  const handleSend = (text: string) => {
    const userMessage: ChatMessageData = {
      id: nextId(),
      role: "user",
      content: text,
      time: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMessage]);
    setPending(true);

    setTimeout(() => {
      const reply = CANNED_REPLIES[Math.floor(Math.random() * CANNED_REPLIES.length)];
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "assistant",
          content: reply,
          time: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setPending(false);
    }, 900);
  };

  return (
    <AiPromptPage
      messages={messages}
      onSend={handleSend}
      pending={pending}
      suggestions={[
        "이번 달 매출 요약해줘",
        "비활성 회원 목록 정리해줘",
        "신규 회원 온보딩 메일 초안 써줘",
      ]}
    />
  );
}
