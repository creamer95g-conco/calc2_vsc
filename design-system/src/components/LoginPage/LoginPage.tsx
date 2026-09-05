import { FormEvent, ReactNode, useState } from "react";
import styles from "./LoginPage.module.css";
import logo from "../../assets/coanko-logo.png";
import { Input } from "../Input";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { Icon } from "../Icon";

export interface LoginValues {
  email: string;
  password: string;
  remember: boolean;
}

export interface LoginPageProps {
  brandName?: string;
  brandTitle?: ReactNode;
  brandSubtitle?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  loading?: boolean;
  errorText?: string;
  onSubmit: (values: LoginValues) => void;
  onForgotPassword?: () => void;
  footer?: ReactNode;
}

export function LoginPage({
  brandName = "코앤코시스템",
  brandTitle = (
    <>
      업무를 더 스마트하게,
      <br />
      코앤코 통합 업무 플랫폼
    </>
  ),
  brandSubtitle = "하나의 계정으로 코앤코시스템의 모든 업무 시스템에 로그인하세요.",
  title = "로그인",
  subtitle = "계정 정보를 입력해주세요.",
  loading = false,
  errorText,
  onSubmit,
  onForgotPassword,
  footer,
}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ email, password, remember });
  };

  return (
    <div className={styles.layout}>
      <div className={styles.brandPanel}>
        <div className={styles.brandTop}>
          <img className={styles.brandLogo} src={logo} alt={brandName} />
          <span className={styles.brandName}>{brandName}</span>
        </div>
        <div className={styles.brandBody}>
          <p className={styles.brandTitle}>{brandTitle}</p>
          <p className={styles.brandSubtitle}>{brandSubtitle}</p>
        </div>
        <span className={styles.brandFooter}>© (주)코앤코시스템</span>
      </div>

      <div className={styles.formPanel}>
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h1 className={styles.formTitle}>{title}</h1>
            <p className={styles.formSubtitle}>{subtitle}</p>
          </div>

          {errorText && (
            <div className={styles.errorBanner}>
              <Icon name="error" size={18} color="currentColor" />
              {errorText}
            </div>
          )}

          <form className={styles.form} onSubmit={handleSubmit}>
            <Input
              label="이메일"
              type="email"
              placeholder="you@coanko.com"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className={styles.passwordField}>
              <Input
                label="비밀번호"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 표시"}
              >
                <Icon name={showPassword ? "visibility_off" : "visibility"} size={18} />
              </button>
            </div>

            <div className={styles.optionsRow}>
              <Checkbox
                label="로그인 상태 유지"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              {onForgotPassword && (
                <button type="button" className={styles.forgotLink} onClick={onForgotPassword}>
                  비밀번호를 잊으셨나요?
                </button>
              )}
            </div>

            <Button type="submit" variant="primary" size="lg" disabled={loading}>
              {loading ? "로그인 중..." : "로그인"}
            </Button>
          </form>

          {footer && <div className={styles.footerText}>{footer}</div>}
        </div>
      </div>
    </div>
  );
}
