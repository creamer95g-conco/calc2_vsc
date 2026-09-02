import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { createPortal } from "react-dom";
import styles from "./Toast.module.css";
import { Icon } from "../Icon";

export type ToastTone = "default" | "success" | "danger";

export interface ToastOptions {
  tone?: ToastTone;
  duration?: number;
}

interface ToastEntry extends Required<ToastOptions> {
  id: number;
  message: string;
}

interface ToastContextValue {
  toast: (message: string, options?: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toneIcon: Record<ToastTone, string> = {
  default: "info",
  success: "check_circle",
  danger: "error",
};

let idSeq = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<ToastEntry[]>([]);

  const dismiss = useCallback((id: number) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, options?: ToastOptions) => {
      const id = ++idSeq;
      const entry: ToastEntry = {
        id,
        message,
        tone: options?.tone ?? "default",
        duration: options?.duration ?? 3000,
      };
      setEntries((prev) => [...prev, entry]);
      setTimeout(() => dismiss(id), entry.duration);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div className={styles.viewport}>
          {entries.map((entry) => (
            <div
              key={entry.id}
              className={[
                styles.toast,
                entry.tone === "success" && styles.toastSuccess,
                entry.tone === "danger" && styles.toastDanger,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <Icon name={toneIcon[entry.tone]} size={18} color="currentColor" className={styles.icon} />
              <span className={styles.message}>{entry.message}</span>
              <button
                type="button"
                className={styles.closeButton}
                onClick={() => dismiss(entry.id)}
                aria-label="닫기"
              >
                <Icon name="close" size={16} color="currentColor" />
              </button>
            </div>
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}
