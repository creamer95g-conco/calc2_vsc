import { useEffect, useRef, useState } from "react";
import styles from "./AiPromptPage.module.css";
import { ChatMessage, ChatRole } from "../ChatMessage";
import { ChatInput } from "../ChatInput";
import logo from "../../assets/coanko-logo.png";

export interface ChatMessageData {
  id: string;
  role: ChatRole;
  content: string;
  time?: string;
}

export interface AiPromptPageProps {
  messages: ChatMessageData[];
  onSend: (text: string) => void;
  pending?: boolean;
  suggestions?: string[];
  assistantName?: string;
  greetingTitle?: string;
  greetingSubtitle?: string;
  inputHint?: string;
}

export function AiPromptPage({
  messages,
  onSend,
  pending = false,
  suggestions = [],
  assistantName = "코앤코 AI",
  greetingTitle = "무엇을 도와드릴까요?",
  greetingSubtitle = "업무 데이터 조회, 문서 초안 작성, 사내 규정 질의 등을 물어보세요.",
  inputHint = "코앤코 AI는 실수를 할 수 있습니다. 중요한 정보는 다시 확인해주세요.",
}: AiPromptPageProps) {
  const [value, setValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  const handleSend = (text: string) => {
    if (!text.trim() || pending) return;
    onSend(text.trim());
    setValue("");
  };

  return (
    <div className={styles.page}>
      {messages.length === 0 ? (
        <div className={styles.emptyState}>
          <img className={styles.emptyLogo} src={logo} alt={assistantName} />
          <h1 className={styles.emptyTitle}>{greetingTitle}</h1>
          <p className={styles.emptySubtitle}>{greetingSubtitle}</p>
          {suggestions.length > 0 && (
            <div className={styles.suggestions}>
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={styles.suggestionChip}
                  onClick={() => handleSend(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className={styles.messages} ref={scrollRef}>
          {messages.map((m) => (
            <ChatMessage
              key={m.id}
              role={m.role}
              content={m.content}
              time={m.time}
              assistantName={assistantName}
            />
          ))}
          {pending && <ChatMessage role="assistant" pending assistantName={assistantName} />}
        </div>
      )}

      <div className={styles.inputArea}>
        <ChatInput
          value={value}
          onChange={setValue}
          onSend={() => handleSend(value)}
          disabled={pending}
          hint={inputHint}
        />
      </div>
    </div>
  );
}
