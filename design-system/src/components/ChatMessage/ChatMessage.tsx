import { ReactNode } from "react";
import styles from "./ChatMessage.module.css";
import logo from "../../assets/coanko-logo.png";

export type ChatRole = "user" | "assistant";

export interface ChatMessageProps {
  role: ChatRole;
  content?: ReactNode;
  time?: string;
  pending?: boolean;
  userName?: string;
  assistantName?: string;
}

function initials(name: string) {
  return name.trim().slice(0, 2).toUpperCase();
}

export function ChatMessage({
  role,
  content,
  time,
  pending = false,
  userName = "나",
  assistantName = "코앤코 AI",
}: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={[styles.row, isUser && styles.rowUser].filter(Boolean).join(" ")}>
      <span className={styles.avatar}>
        {isUser ? (
          initials(userName)
        ) : (
          <img className={styles.avatarImg} src={logo} alt={assistantName} />
        )}
      </span>
      <div className={styles.bubbleCol}>
        <div
          className={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAssistant].join(" ")}
        >
          {pending ? (
            <span className={styles.typing}>
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
            </span>
          ) : (
            content
          )}
        </div>
        {time && !pending && <span className={styles.time}>{time}</span>}
      </div>
    </div>
  );
}
