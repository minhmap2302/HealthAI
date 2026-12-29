import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes
} from 'react';
import { Link, NavLink } from 'react-router-dom';
import officialLogo from '../../assets/brand/caloviet-logo-official.png';

/* ==================== Official Logo Medallion (Unmodified Red/Gold Logo on Crisp White) ==================== */
export function BrandLogoMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const heightCls = size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9' : 'h-7';
  const padCls = size === 'sm' ? 'px-2 py-0.5' : size === 'lg' ? 'px-3 py-1' : 'px-2.5 py-1';
  return (
    <span className={`inline-flex items-center justify-center rounded-full bg-white ${padCls} shadow-[0_0_20px_rgba(255,255,255,0.14)] shrink-0`}>
      <img
        src={officialLogo}
        alt="CALOVIET SINCE 2026"
        className={`${heightCls} w-auto object-contain`}
      />
    </span>
  );
}

/* ==================== Decorative Orbital SVG Accents (Pure Atmosphere — Never Health Data) ==================== */
export function OrbitalAccentSvg({
  variant = 'corner',
  className = ''
}: {
  variant?: 'corner' | 'arc' | 'rings' | 'constellation';
  className?: string;
}) {
  if (variant === 'constellation') {
    return (
      <svg
        width="360"
        height="260"
        viewBox="0 0 360 260"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <ellipse
          cx="220"
          cy="80"
          rx="168"
          ry="74"
          transform="rotate(-18 220 80)"
          stroke="rgba(255,255,255,0.11)"
          strokeWidth="1"
        />
        <ellipse
          cx="220"
          cy="80"
          rx="116"
          ry="48"
          transform="rotate(-18 220 80)"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle cx="220" cy="80" r="34" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
        <circle cx="220" cy="80" r="3.5" fill="rgba(255,255,255,0.85)" />
        <circle cx="96" cy="120" r="2.2" fill="rgba(255,255,255,0.65)" />
        <circle cx="312" cy="48" r="2" fill="rgba(255,255,255,0.55)" />
        <circle cx="154" cy="40" r="1.5" fill="rgba(255,255,255,0.40)" />
        <circle cx="272" cy="146" r="1.8" fill="rgba(255,255,255,0.45)" />
      </svg>
    );
  }

  if (variant === 'rings') {
    return (
      <svg
        width="112"
        height="112"
        viewBox="0 0 112 112"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <circle cx="56" cy="56" r="46" stroke="rgba(255,255,255,0.10)" strokeWidth="1" strokeDasharray="3 5" />
        <ellipse
          cx="56"
          cy="56"
          rx="42"
          ry="18"
          transform="rotate(-22 56 56)"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <circle cx="56" cy="56" r="20" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <circle cx="56" cy="56" r="4" fill="rgba(255,255,255,0.85)" />
        <circle cx="94" cy="40" r="2.2" fill="rgba(255,255,255,0.65)" />
        <circle cx="22" cy="70" r="1.6" fill="rgba(255,255,255,0.40)" />
      </svg>
    );
  }

  if (variant === 'arc') {
    return (
      <svg
        width="260"
        height="160"
        viewBox="0 0 260 160"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M28 158 C 72 64, 158 18, 258 14"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <path
          d="M78 158 C 118 88, 184 54, 258 48"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
          strokeDasharray="4 5"
        />
        <circle cx="176" cy="36" r="2.2" fill="rgba(255,255,255,0.55)" />
        <circle cx="118" cy="96" r="1.5" fill="rgba(255,255,255,0.35)" />
      </svg>
    );
  }

  return (
    <svg
      width="176"
      height="132"
      viewBox="0 0 176 132"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="164" cy="12" r="96" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <circle cx="164" cy="12" r="64" stroke="rgba(255,255,255,0.11)" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="164" cy="12" r="34" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <circle cx="106" cy="40" r="2.2" fill="rgba(255,255,255,0.55)" />
      <circle cx="136" cy="70" r="1.5" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

/* ==================== Button (Monochrome White Pill Primary) ==================== */
type ButtonVariant = 'primary' | 'brand' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-white text-[#050505] hover:bg-[#E5E5E5] border border-white shadow-[0_4px_20px_-6px_rgba(255,255,255,0.35)]',
  brand: 'bg-white text-[#050505] hover:bg-[#E5E5E5] border border-white shadow-[0_4px_20px_-6px_rgba(255,255,255,0.35)]',
  secondary: 'bg-[#171717] text-white hover:bg-[#242424] border border-[#383838]',
  ghost: 'bg-transparent text-[#A3A3A3] hover:bg-[#171717] hover:text-white border border-transparent',
  danger: 'bg-[rgba(239,68,68,0.16)] text-[#FCA5A5] hover:bg-[rgba(239,68,68,0.24)] border border-[rgba(248,113,113,0.36)]'
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'min-h-[36px] px-3.5 text-[13px]',
  md: 'min-h-[42px] px-5 text-[14px]',
  lg: 'min-h-[48px] px-6 text-[15px]'
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium cv-transition active:scale-[0.985] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    />
  );
}

interface PillLinkProps {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function PillLink({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children
}: PillLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium cv-transition active:scale-[0.985] ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

/* ==================== Standardized CDL v1.3 Form Controls ==================== */
const FIELD_BASE_CLS =
  'w-full rounded-[10px] border bg-[#070707] px-3.5 py-2.5 text-[14px] text-white placeholder:text-[#737373] cv-transition hover:border-[#4A4A4A] disabled:opacity-50';

export function FormField({
  id,
  label,
  hint,
  error,
  children
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[13px] font-medium text-white">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-[12px] text-[#8E8E8E]">{hint}</p>}
      {error && (
        <p id={`${id}-error`} aria-live="polite" className="text-[12px] text-[#FCA5A5]">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({
  hasError = false,
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  return (
    <input
      aria-invalid={hasError || undefined}
      {...props}
      className={`${FIELD_BASE_CLS} ${
        hasError ? 'border-[rgba(248,113,113,0.65)]' : 'border-[#363636]'
      } ${className}`}
    />
  );
}

/**
 * UX-04: Accessible Password Field with Show/Hide Visibility Toggle.
 * - Uses type="button" to prevent accidental form submission.
 * - Preserves browser password-manager autocomplete semantics and keyboard access.
 */
export function PasswordInput({
  hasError = false,
  className = '',
  disabled,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { hasError?: boolean }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        aria-invalid={hasError || undefined}
        disabled={disabled}
        {...props}
        type={visible ? 'text' : 'password'}
        className={`${FIELD_BASE_CLS} pr-11 ${
          hasError ? 'border-[rgba(248,113,113,0.65)]' : 'border-[#363636]'
        } ${className}`}
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={visible ? 'Ẩn ký tự đã nhập' : 'Hiện ký tự đã nhập'}
        title={visible ? 'Ẩn ký tự đã nhập' : 'Hiện ký tự đã nhập'}
        aria-pressed={visible}
        onClick={() => setVisible((prev) => !prev)}
        className="absolute inset-y-0 right-1.5 my-auto h-8 w-8 rounded-[8px] inline-flex items-center justify-center text-[#A3A3A3] hover:bg-white/10 hover:text-white disabled:opacity-40 cursor-pointer cv-transition"
      >
        {visible ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}

export function SelectInput({
  hasError = false,
  className = '',
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }) {
  return (
    <select
      {...props}
      className={`${FIELD_BASE_CLS} ${
        hasError ? 'border-[rgba(248,113,113,0.65)]' : 'border-[#363636]'
      } ${className}`}
    />
  );
}

export function TextAreaInput({
  hasError = false,
  className = '',
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  return (
    <textarea
      {...props}
      className={`${FIELD_BASE_CLS} ${
        hasError ? 'border-[rgba(248,113,113,0.65)]' : 'border-[#363636]'
      } ${className}`}
    />
  );
}

export function CheckboxTile({
  checked,
  onChange,
  children,
  subtle = false
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  subtle?: boolean;
}) {
  return (
    <label
      className={`flex items-start gap-3 rounded-[10px] border p-3 text-[13px] cursor-pointer cv-transition ${
        checked
          ? 'border-white/35 bg-white/[0.04] text-white'
          : subtle
            ? 'border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] hover:border-[#3A3A3A]'
            : 'border-[#2D2D2D] bg-[#0B0B0B] text-[#E5E5E5] hover:border-[#424242]'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-white cursor-pointer"
      />
      <span className="leading-relaxed">{children}</span>
    </label>
  );
}

/* ==================== Standardized Notifications & Loading ==================== */
export function NotificationBanner({
  tone = 'info',
  children,
  onDismiss
}: {
  tone?: 'info' | 'success' | 'warning' | 'error';
  children: ReactNode;
  onDismiss?: () => void;
}) {
  const styles = {
    info: 'border-[#353535] bg-[#141414] text-[#E5E5E5]',
    success: 'border-[var(--color-cv-success-border)] bg-[var(--color-cv-success-bg)] text-[var(--color-cv-success-ink)]',
    warning: 'border-[var(--color-cv-warn-border)] bg-[var(--color-cv-warn-bg)] text-[var(--color-cv-warn-ink)]',
    error: 'border-[var(--color-cv-error-border)] bg-[var(--color-cv-error-bg)] text-[var(--color-cv-error-ink)]'
  };

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live={tone === 'error' ? 'assertive' : 'polite'}
      className={`rounded-[12px] border px-4 py-3 text-[13px] font-medium flex items-start justify-between gap-3 ${styles[tone]}`}
    >
      <div className="leading-relaxed">{children}</div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Đóng thông báo"
          className="text-xs underline opacity-85 hover:opacity-100 cursor-pointer shrink-0"
        >
          Đóng
        </button>
      )}
    </div>
  );
}

export function LoadingPanel({
  title = 'Đang tải không gian làm việc...',
  description = 'Hệ thống đang xác thực dữ liệu một cách an toàn.'
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="cv-bento-elevated rounded-[20px] px-7 py-8 text-center space-y-3 max-w-sm w-full"
    >
      <div className="flex justify-center">
        <OrbitalAccentSvg variant="rings" className="h-16 w-16 opacity-90" />
      </div>
      <p className="text-[15px] font-semibold text-white">{title}</p>
      <p className="text-[13px] text-[#A3A3A3] leading-relaxed">{description}</p>
    </div>
  );
}

/* ==================== Status & Role Badges (Color + Icon Always) ==================== */
export type BadgeTone = 'success' | 'warning' | 'locked' | 'neutral' | 'brand' | 'error';

const BADGE_STYLES: Record<BadgeTone, { cls: string; icon: string }> = {
  success: {
    cls: 'bg-[var(--color-cv-success-bg)] text-[var(--color-cv-success-ink)] border-[var(--color-cv-success-border)]',
    icon: '✓'
  },
  warning: {
    cls: 'bg-[var(--color-cv-warn-bg)] text-[var(--color-cv-warn-ink)] border-[var(--color-cv-warn-border)]',
    icon: '!'
  },
  locked: {
    cls: 'bg-[var(--color-cv-warn-bg)] text-[var(--color-cv-warn-ink)] border-[var(--color-cv-warn-border)]',
    icon: '🔒'
  },
  neutral: {
    cls: 'bg-[#171717] text-[#D4D4D4] border-[#303030]',
    icon: '•'
  },
  brand: {
    cls: 'bg-[var(--color-cv-gold-soft)] text-[#F5E7C6] border-[var(--color-cv-gold-border)]',
    icon: '◆'
  },
  error: {
    cls: 'bg-[var(--color-cv-error-bg)] text-[var(--color-cv-error-ink)] border-[var(--color-cv-error-border)]',
    icon: '✕'
  }
};

export function Badge({
  tone = 'neutral',
  children,
  className = ''
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  const { cls, icon } = BADGE_STYLES[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium leading-5 ${cls} ${className}`}
    >
      <span aria-hidden="true" className="text-[11px]">
        {icon}
      </span>
      {children}
    </span>
  );
}

export function RoleBadge({ role }: { role: 'ADMIN' | 'COACH' | 'CLIENT' }) {
  const map: Record<'ADMIN' | 'COACH' | 'CLIENT', { tone: BadgeTone; label: string }> = {
    ADMIN: { tone: 'neutral', label: 'Quản trị viên' },
    COACH: { tone: 'brand', label: 'Huấn luyện viên' },
    CLIENT: { tone: 'success', label: 'Khách hàng' }
  };
  const cfg = map[role];
  return <Badge tone={cfg.tone}>{cfg.label}</Badge>;
}

export function AccountStatusBadge({
  status
}: {
  status: 'ACTIVE' | 'INVITED' | 'SUSPENDED' | 'DELETION_PENDING' | 'DELETED';
}) {
  const map: Record<
    'ACTIVE' | 'INVITED' | 'SUSPENDED' | 'DELETION_PENDING' | 'DELETED',
    { tone: BadgeTone; label: string }
  > = {
    ACTIVE: { tone: 'success', label: 'Đang hoạt động' },
    INVITED: { tone: 'warning', label: 'Chờ kích hoạt' },
    SUSPENDED: { tone: 'error', label: 'Đang tạm khóa' },
    DELETION_PENDING: { tone: 'warning', label: 'Chờ xóa tài khoản' },
    DELETED: { tone: 'neutral', label: 'Đã xóa' }
  };
  const cfg = map[status] ?? { tone: 'neutral' as BadgeTone, label: status };
  return <Badge tone={cfg.tone}>{cfg.label}</Badge>;
}

/* ==================== Bento Space Surfaces & Panels ==================== */
export function BentoPanel({
  children,
  variant = 'base',
  interactive = false,
  orbital = 'none',
  className = ''
}: {
  children: ReactNode;
  variant?: 'base' | 'elevated' | 'hero';
  interactive?: boolean;
  orbital?: 'none' | 'corner' | 'arc' | 'constellation';
  className?: string;
}) {
  const variantCls =
    variant === 'hero'
      ? 'cv-bento-hero rounded-[20px]'
      : variant === 'elevated'
        ? 'cv-bento-elevated rounded-[20px]'
        : 'cv-bento-panel rounded-[18px]';

  return (
    <div
      className={`relative overflow-hidden ${variantCls} ${interactive ? 'cv-bento-interactive' : ''} ${className}`}
    >
      {orbital === 'corner' && (
        <OrbitalAccentSvg variant="corner" className="absolute top-0 right-0 opacity-85" />
      )}
      {orbital === 'arc' && (
        <OrbitalAccentSvg variant="arc" className="absolute bottom-0 right-0 opacity-80" />
      )}
      {orbital === 'constellation' && (
        <OrbitalAccentSvg variant="constellation" className="absolute -top-4 -right-6 opacity-90" />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function SurfaceCard({
  children,
  className = '',
  elevated = false
}: {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
}) {
  return (
    <div
      className={`rounded-[18px] ${
        elevated ? 'cv-bento-elevated' : 'cv-bento-panel'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function BentoMetricCard({
  label,
  value,
  meta,
  scopeTag,
  orbital = true,
  accentTone = 'neutral'
}: {
  label: string;
  value: string;
  meta: string;
  scopeTag?: string;
  orbital?: boolean;
  accentTone?: 'neutral' | 'success' | 'warning' | 'error';
}) {
  const dotCls =
    accentTone === 'success'
      ? 'bg-[#86EFAC]'
      : accentTone === 'warning'
        ? 'bg-[#FCD34D]'
        : accentTone === 'error'
          ? 'bg-[#FCA5A5]'
          : 'bg-white/80';

  return (
    <BentoPanel variant="elevated" interactive orbital={orbital ? 'corner' : 'none'} className="p-4 sm:p-5">
      <div className="flex flex-col justify-between h-full space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotCls}`} aria-hidden="true" />
            <p className="text-[12px] font-medium text-[#A3A3A3] leading-snug">{label}</p>
          </div>
          {scopeTag && (
            <span className="shrink-0 rounded-full border border-[#2F2F2F] bg-[#0D0D0D]/90 px-2 py-0.5 text-[10px] font-medium text-[#A3A3A3]">
              {scopeTag}
            </span>
          )}
        </div>
        <div>
          <p className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-none cv-tabular text-white">
            {value}
          </p>
          <p className="mt-2 text-[12px] text-[#A3A3A3] leading-relaxed">{meta}</p>
        </div>
      </div>
    </BentoPanel>
  );
}

export function BentoNavItem({
  to,
  label,
  icon,
  end = false,
  onClick
}: {
  to: string;
  label: string;
  icon: string;
  end?: boolean;
  onClick?: () => void;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `group flex items-center justify-between gap-3 rounded-[12px] px-3.5 py-2.5 text-[13.5px] font-medium cv-transition ${
          isActive
            ? 'bg-white text-[#050505] shadow-[0_6px_22px_-8px_rgba(255,255,255,0.45)]'
            : 'text-[#A3A3A3] hover:bg-[#171717] hover:text-white border border-transparent hover:border-[#2B2B2B]'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span className="flex items-center gap-3 min-w-0">
            <span
              aria-hidden="true"
              className={`w-5 text-center text-[14px] shrink-0 ${
                isActive ? 'text-[#050505]' : 'text-[#8C8C8C] group-hover:text-white'
              }`}
            >
              {icon}
            </span>
            <span className="truncate">{label}</span>
          </span>
          {isActive && (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#050505] shrink-0"
            />
          )}
        </>
      )}
    </NavLink>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actions
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4 pb-1">
      <div className="space-y-1.5 min-w-0">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B0B0B0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-cv-gold)]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h1 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.028em] leading-[1.15] text-white">
          {title}
        </h1>
        {description && (
          <p className="text-[14px] text-[#B0B0B0] max-w-2xl leading-relaxed">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 max-w-full">{actions}</div>}
    </header>
  );
}

export const BentoSectionHeader = SectionHeader;

export function EmptyState({
  title,
  description,
  action
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-[18px] border border-dashed border-[#343434] bg-[#0D0D0D]/90 px-6 py-10 text-center space-y-3">
      <div className="flex justify-center">
        <OrbitalAccentSvg variant="rings" className="h-20 w-20 opacity-85" />
      </div>
      <p className="text-[16px] font-semibold text-white">{title}</p>
      <p className="mx-auto max-w-md text-[13px] text-[#A3A3A3] leading-relaxed">{description}</p>
      {action && <div className="pt-2 flex justify-center">{action}</div>}
    </div>
  );
}

/* ==================== Orbital Monochrome Nutrition Ring (Null != Zero) ==================== */
export function CalorieRingSvg({
  actualKcal,
  targetKcal,
  size = 160
}: {
  actualKcal: number | null;
  targetKcal: number | null;
  size?: number;
}) {
  const stroke = 9;
  const r = (size - 28 - stroke) / 2;
  const outerOrbitR = size / 2 - 4;
  const circ = 2 * Math.PI * r;
  const validRatio =
    actualKcal !== null && targetKcal !== null && targetKcal > 0
      ? Math.min(actualKcal / targetKcal, 1)
      : 0;
  const offset = circ * (1 - validRatio);
  const pct =
    actualKcal !== null && targetKcal !== null && targetKcal > 0
      ? Math.round((actualKcal / targetKcal) * 100)
      : null;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={outerOrbitR}
          fill="none"
          stroke="rgba(214,183,122,0.28)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#262626"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className="cv-transition"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <span className="cv-tabular text-[24px] font-semibold leading-tight text-white">
          {actualKcal !== null ? actualKcal.toLocaleString('vi-VN') : '—'}
        </span>
        <span className="mt-0.5 text-[11px] font-medium text-[#A3A3A3]">
          {targetKcal !== null ? `/ ${targetKcal.toLocaleString('vi-VN')} kcal` : 'Chưa có mục tiêu'}
        </span>
        {pct !== null && (
          <span className="mt-0.5 text-[11px] font-semibold text-white/90 cv-tabular">{pct}%</span>
        )}
      </div>
    </div>
  );
}

export function MacroProgressBar({
  label,
  actualG,
  targetG,
  barColor = 'bg-white'
}: {
  label: string;
  actualG: number | null;
  targetG: number | null;
  barColor?: string;
}) {
  const pct =
    actualG !== null && targetG !== null && targetG > 0
      ? Math.min(Math.round((actualG / targetG) * 100), 100)
      : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2 text-[13px]">
        <span className="font-medium text-white">{label}</span>
        <span className="cv-tabular text-[#A3A3A3] text-right">
          <strong className="font-semibold text-white">
            {actualG !== null ? `${actualG} g` : '—'}
          </strong>
          {targetG !== null ? ` / ${targetG} g` : ' (chưa đặt mục tiêu)'}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#242424] border border-[#2C2C2C]">
        <div
          className={`h-full rounded-full cv-transition ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ==================== State Banner ==================== */
export function StateBanner({
  kind,
  title,
  message,
  action
}: {
  kind: 'loading' | 'empty' | 'error' | 'restricted';
  title: string;
  message: string;
  action?: ReactNode;
}) {
  const styleMap = {
    loading: 'border-[#303030] bg-[#171717] text-white',
    empty: 'border-[#303030] bg-[#0D0D0D] text-white',
    error: 'border-[var(--color-cv-error-border)] bg-[var(--color-cv-error-bg)] text-[var(--color-cv-error-ink)]',
    restricted: 'border-[var(--color-cv-warn-border)] bg-[var(--color-cv-warn-bg)] text-[var(--color-cv-warn-ink)]'
  };

  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      aria-live={kind === 'error' ? 'assertive' : 'polite'}
      className={`rounded-[14px] border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${styleMap[kind]}`}
    >
      <div className="space-y-1">
        <p className="text-[14px] font-semibold">{title}</p>
        <p className="text-[13px] opacity-90 leading-relaxed">{message}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* ==================== Accessible Modal Dialog ==================== */
const MODAL_FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ModalDialog({
  open,
  title,
  onClose,
  children
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialogPanelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  // Keep latest onClose callback without re-triggering the open/focus lifecycle on parent rerenders
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (open) {
      if (!wasOpenRef.current) {
        wasOpenRef.current = true;
        previouslyFocusedRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        closeBtnRef.current?.focus();
      }

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onCloseRef.current();
          return;
        }
        if (event.key === 'Tab' && dialogPanelRef.current) {
          const focusables = dialogPanelRef.current.querySelectorAll<HTMLElement>(
            MODAL_FOCUSABLE_SELECTOR
          );
          if (focusables.length === 0) {
            event.preventDefault();
            dialogPanelRef.current.focus();
            return;
          }
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement as HTMLElement | null;
          if (!active || !dialogPanelRef.current.contains(active)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
            return;
          }
          if (event.shiftKey && active === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', onKey);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const returnTarget = previouslyFocusedRef.current;
      previouslyFocusedRef.current = null;
      if (returnTarget && returnTarget.isConnected) {
        returnTarget.focus();
      }
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[6px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCloseRef.current();
      }}
    >
      <div
        ref={dialogPanelRef}
        tabIndex={-1}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto cv-scroll-thin rounded-[20px] border border-[#383838] bg-[#141414] p-6 text-white shadow-[var(--shadow-cv-window)] focus:outline-none"
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#2B2B2B]">
          <h3 className="text-[17px] font-semibold text-white">{title}</h3>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => onCloseRef.current()}
            aria-label="Đóng hộp thoại"
            className="h-8 w-8 rounded-full inline-flex items-center justify-center text-[#A3A3A3] hover:bg-[#242424] hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>
        <div className="pt-4">{children}</div>
      </div>
    </div>
  );
}

/* ==================== Below-The-Fold Scroll Reveal ==================== */
export function ScrollReveal({
  children,
  className = ''
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-visible={visible ? 'true' : 'false'} className={`cv-reveal ${className}`}>
      {children}
    </div>
  );
}
