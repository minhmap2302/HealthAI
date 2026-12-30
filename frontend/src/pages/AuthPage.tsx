import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ApiProblemError,
  getHomeRouteForRole,
  resolveUserRole
} from '../api/authClient';
import { useAuth } from '../auth/AuthContext';
import { AuthShell, type AuthValueCard } from '../components/AuthShell';
import {
  CaloVietDatePicker,
  getMaxAdultBirthDateIso
} from '../components/ui/CaloVietDatePicker';
import {
  Badge,
  Button,
  CheckboxTile,
  FormField,
  NotificationBanner,
  PasswordInput,
  PillLink,
  RoleBadge,
  TextInput
} from '../components/ui/Primitives';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

interface AuthLocationState {
  from?: string;
  notice?: string;
}

const AUTH_VALUE_CARDS: readonly AuthValueCard[] = [
  {
    tag: 'Minh bạch dữ liệu',
    title: '7 chỉ số dinh dưỡng truy vết',
    body: 'Năng lượng, đạm, tinh bột, béo, đường, xơ và natri từ nguồn chuẩn — giá trị thiếu luôn hiển thị “—”.'
  },
  {
    tag: 'Chủ động đồng hành',
    title: 'Độc lập hoặc kết nối Coach',
    body: 'Sử dụng cá nhân ngay hôm nay; chia sẻ dữ liệu với Huấn luyện viên chỉ khi bạn đồng ý tường minh.'
  }
];

const AUTH_SAFETY_NOTES: readonly string[] = [
  'Dành cho người trưởng thành từ đủ 18 tuổi',
  'Không chẩn đoán bệnh, không kê đơn và không thay thế bác sĩ'
];

export function isAtLeast18YearsOld(birthDateStr: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDateStr.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  let age = currentYear - year;
  if (currentMonth < month || (currentMonth === month && currentDay < day)) {
    age -= 1;
  }
  return age >= 18;
}

/**
 * Canonical Authentication Page — CDL v1.3 (Health Bento Space).
 * - UX-01: URL & mode strictly synchronized across direct routes, tab switch, refresh, and history back/forward.
 * - UX-02: Login-required transient notices are scoped to Login mode and cleared on mode switch.
 * - UX-03: Login and Register maintain completely isolated React state and distinct form/input elements.
 * - UX-04/05: Accessible show/hide PasswordInput controls + dark autofill support.
 * - UX-06: Single clear Coach invitation activation entry point (no redundant footer duplicate).
 * - UX-07: Standardized validation, server errors, loading/disabled states, and mandatory 18+/consent rules.
 */
export function AuthPage({ initialMode }: AuthPageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, login, register, logout, sessionNotice, clearSessionNotice } = useAuth();

  // UX-01: Single source of truth derived from current URL (query param -> pathname -> initialMode)
  const queryMode = searchParams.get('mode');
  const mode: 'login' | 'register' =
    queryMode === 'register'
      ? 'register'
      : queryMode === 'login'
        ? 'login'
        : location.pathname === '/register'
          ? 'register'
          : location.pathname === '/login'
            ? 'login'
            : initialMode ?? 'login';

  // UX-03: Strictly isolated Login credential state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // UX-03: Strictly isolated Registration state (never inherits Login credentials)
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [ageConfirmed18Plus, setAgeConfirmed18Plus] = useState(false);
  const [coreConsentGranted, setCoreConsentGranted] = useState(false);
  const [aiVisionConsentGranted, setAiVisionConsentGranted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [noticeDismissed, setNoticeDismissed] = useState(false);

  // Re-arm notice display if a fresh session-revocation notice arrives from AuthContext
  useEffect(() => {
    if (sessionNotice) setNoticeDismissed(false);
  }, [sessionNotice]);

  // UX-02: Scope login-required location notice exclusively to login mode & suppress once user switches modes
  const locationState = (location.state as AuthLocationState | null) ?? null;
  const activeNotice =
    mode === 'login' && !noticeDismissed ? (sessionNotice ?? locationState?.notice ?? null) : null;

  function switchMode(nextMode: 'login' | 'register') {
    if (nextMode === mode) return;
    setErrorMessage(null);
    setFieldErrors({});
    setNoticeDismissed(true);
    clearSessionNotice();
    navigate(`/auth?mode=${nextMode}`, { state: null });
  }

  async function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    clearSessionNotice();

    const nextErrors: Record<string, string> = {};
    if (!loginEmail.trim()) nextErrors.email = 'Vui lòng nhập địa chỉ email.';
    if (!loginPassword) nextErrors.password = 'Vui lòng nhập mật khẩu.';
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorMessage('Vui lòng nhập đầy đủ email và mật khẩu để đăng nhập.');
      return;
    }

    setSubmitting(true);
    try {
      const loggedInUser = await login({ email: loginEmail.trim(), password: loginPassword });
      const targetRoute = getHomeRouteForRole(resolveUserRole(loggedInUser));
      navigate(targetRoute, { replace: true });
    } catch (err) {
      if (err instanceof ApiProblemError) {
        setErrorMessage(err.messageVi || 'Yêu cầu xác thực không thành công.');
        setFieldErrors(err.fieldErrors || {});
      } else {
        setErrorMessage(
          'Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra lại kết nối và thử lại.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegisterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    clearSessionNotice();

    const nextErrors: Record<string, string> = {};
    if (!registerEmail.trim()) nextErrors.email = 'Vui lòng nhập địa chỉ email.';
    if (registerPassword.length < 8) nextErrors.password = 'Mật khẩu phải có ít nhất 8 ký tự.';
    if (!birthDate) {
      nextErrors.birthDate = 'Vui lòng chọn ngày sinh đầy đủ.';
    } else if (!isAtLeast18YearsOld(birthDate)) {
      nextErrors.birthDate = 'CaloViet hiện chỉ dành cho người từ đủ 18 tuổi trở lên.';
    }
    if (!ageConfirmed18Plus) nextErrors.ageConfirmed18Plus = 'Bạn cần xác nhận từ đủ 18 tuổi.';
    if (!coreConsentGranted) {
      nextErrors.coreConsentGranted = 'Cần đồng ý điều khoản cốt lõi để tạo tài khoản.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorMessage('Vui lòng kiểm tra lại thông tin đăng ký trước khi tiếp tục.');
      return;
    }

    setSubmitting(true);
    try {
      const registeredUser = await register({
        email: registerEmail.trim(),
        password: registerPassword,
        displayName: displayName.trim() || undefined,
        birthDate,
        ageConfirmed18Plus,
        coreConsentGranted,
        aiVisionConsentGranted,
        policyVersion: 'v1.0'
      });
      const targetRoute = getHomeRouteForRole(resolveUserRole(registeredUser));
      navigate(targetRoute, { replace: true });
    } catch (err) {
      if (err instanceof ApiProblemError) {
        setErrorMessage(err.messageVi || 'Yêu cầu đăng ký không thành công.');
        setFieldErrors(err.fieldErrors || {});
      } else {
        setErrorMessage(
          'Không thể kết nối máy chủ dịch vụ — vui lòng kiểm tra lại kết nối và thử lại.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (user) {
    const currentRole = resolveUserRole(user);
    const homeRoute = getHomeRouteForRole(currentRole);
    return (
      <AuthShell
        eyebrow="Phiên làm việc đang hoạt động"
        headline="Hiểu cơ thể. Làm chủ dinh dưỡng."
        description="Tài khoản của bạn đã được xác thực an toàn. Bạn có thể tiếp tục vào không gian làm việc phù hợp hoặc đăng xuất khỏi thiết bị này."
        valueCards={AUTH_VALUE_CARDS}
        safetyNotes={AUTH_SAFETY_NOTES}
        footerLeft={
          <Link to="/" className="hover:text-white cv-transition">
            ← Về trang giới thiệu
          </Link>
        }
      >
        <div className="space-y-6 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="success">Đã xác thực phiên</Badge>
            <RoleBadge role={currentRole} />
          </div>

          <div className="space-y-2">
            <h2 className="text-[22px] font-semibold text-white">Phiên đăng nhập hiện tại</h2>
            <p className="text-[14px] text-[#B0B0B0] leading-relaxed">
              Bạn đang đăng nhập với tài khoản{' '}
              <strong className="text-white">{user.displayName || user.email}</strong> ({user.email}).
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <PillLink to={homeRoute} variant="primary" size="lg">
              Vào không gian làm việc →
            </PillLink>
            <Button variant="secondary" size="lg" onClick={() => void logout()}>
              Đăng xuất
            </Button>
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="Không gian dinh dưỡng 18+"
      headline="Hiểu cơ thể. Làm chủ dinh dưỡng."
      description="Theo dõi bữa ăn minh bạch mỗi ngày — tự chủ hoàn toàn hoặc đồng hành cùng Huấn luyện viên khi bạn đồng ý."
      valueCards={AUTH_VALUE_CARDS}
      safetyNotes={AUTH_SAFETY_NOTES}
      footerLeft={
        <Link to="/" className="hover:text-white cv-transition">
          ← Về trang giới thiệu
        </Link>
      }
    >
      <div className="space-y-5">
        {/* Accessible Mode Switcher (UX-01: Syncs URL & Form State) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Chế độ xác thực"
            className="inline-flex rounded-full border border-[#303030] bg-[#080808] p-1"
          >
            <button
              role="tab"
              aria-selected={mode === 'login'}
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-full px-4 py-1.5 text-[13px] font-medium cv-transition cursor-pointer ${
                mode === 'login' ? 'bg-white text-[#050505]' : 'text-[#B0B0B0] hover:text-white'
              }`}
            >
              Đăng nhập
            </button>
            <button
              role="tab"
              aria-selected={mode === 'register'}
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-full px-4 py-1.5 text-[13px] font-medium cv-transition cursor-pointer ${
                mode === 'register' ? 'bg-white text-[#050505]' : 'text-[#B0B0B0] hover:text-white'
              }`}
            >
              Đăng ký (18+)
            </button>
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-cv-gold)]">
            {mode === 'login' ? 'Xác thực an toàn' : 'Khách hàng 18+'}
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white">
            {mode === 'login' ? 'Chào mừng trở lại CaloViet' : 'Tạo tài khoản CaloViet'}
          </h2>
          <p className="text-[13.5px] text-[#B0B0B0] leading-relaxed">
            {mode === 'login'
              ? 'Đăng nhập bằng email và mật khẩu để truy cập đúng không gian vai trò của bạn.'
              : 'Dành cho người từ đủ 18 tuổi. Tự đăng ký công khai chỉ tạo tài khoản Khách hàng.'}
          </p>
        </div>

        {activeNotice && !errorMessage && (
          <NotificationBanner tone="warning">{activeNotice}</NotificationBanner>
        )}

        {errorMessage && (
          <NotificationBanner tone="error">{errorMessage}</NotificationBanner>
        )}

        {mode === 'login' ? (
          <form
            key="login-form"
            onSubmit={handleLoginSubmit}
            className="space-y-4"
            aria-busy={submitting}
            noValidate
          >
            <FormField id="login-email" label="Email" error={fieldErrors.email}>
              <TextInput
                id="login-email"
                name="loginEmail"
                type="email"
                autoComplete="username"
                disabled={submitting}
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="tenban@example.vn"
                hasError={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
              />
            </FormField>

            <FormField id="login-password" label="Mật khẩu" error={fieldErrors.password}>
              <PasswordInput
                id="login-password"
                name="loginPassword"
                autoComplete="current-password"
                disabled={submitting}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Nhập mật khẩu tài khoản"
                hasError={Boolean(fieldErrors.password)}
                aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
              />
            </FormField>

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
              {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </Button>
          </form>
        ) : (
          <form
            key="register-form"
            onSubmit={handleRegisterSubmit}
            className="space-y-3.5"
            aria-busy={submitting}
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <FormField id="register-email" label="Email" error={fieldErrors.email}>
                <TextInput
                  id="register-email"
                  name="registerEmail"
                  type="email"
                  autoComplete="email"
                  disabled={submitting}
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  placeholder="tenban@example.vn"
                  hasError={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'register-email-error' : undefined}
                />
              </FormField>

              <FormField id="register-password" label="Mật khẩu" error={fieldErrors.password}>
                <PasswordInput
                  id="register-password"
                  name="registerPassword"
                  autoComplete="new-password"
                  disabled={submitting}
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  placeholder="Tối thiểu 8 ký tự"
                  hasError={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? 'register-password-error' : undefined}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <FormField id="register-displayname" label="Tên hiển thị (tùy chọn)">
                <TextInput
                  id="register-displayname"
                  name="displayName"
                  type="text"
                  maxLength={120}
                  autoComplete="name"
                  disabled={submitting}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                />
              </FormField>

              <FormField
                id="register-birthdate"
                label="Ngày sinh (đủ 18 tuổi)"
                error={fieldErrors.birthDate}
              >
                <CaloVietDatePicker
                  id="register-birthdate"
                  name="birthDate"
                  disabled={submitting}
                  value={birthDate}
                  onChange={setBirthDate}
                  maxDate={getMaxAdultBirthDateIso()}
                  hasError={Boolean(fieldErrors.birthDate)}
                  ariaDescribedBy={fieldErrors.birthDate ? 'register-birthdate-error' : undefined}
                />
              </FormField>
            </div>

            <fieldset className="space-y-2 rounded-[14px] border border-[#2C2C2C] bg-[#080808]/90 p-3.5">
              <legend className="px-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#E0E0E0]">
                Xác nhận độ tuổi &amp; Quyền riêng tư
              </legend>

              <CheckboxTile checked={ageConfirmed18Plus} onChange={setAgeConfirmed18Plus}>
                Tôi xác nhận từ đủ <strong className="text-white">18 tuổi</strong> trở lên theo quy định sử dụng CaloViet.
              </CheckboxTile>

              <CheckboxTile checked={coreConsentGranted} onChange={setCoreConsentGranted}>
                Tôi đồng ý xử lý dữ liệu dinh dưỡng cốt lõi cho tài khoản cá nhân (bắt buộc).
              </CheckboxTile>

              <CheckboxTile
                checked={aiVisionConsentGranted}
                onChange={setAiVisionConsentGranted}
                subtle
              >
                <strong className="text-white">Tùy chọn (mặc định tắt):</strong> Cho phép gửi ảnh món ăn tối giản để AI gợi ý khi tính năng sẵn sàng.
              </CheckboxTile>
            </fieldset>

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
              {submitting ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
            </Button>
          </form>
        )}

        {/* UX-06: Single clear, discoverable Coach Invitation Activation entry point */}
        <div className="rounded-[12px] border border-[#262626] bg-[#090909]/90 px-4 py-3 text-[13px] text-[#B0B0B0] flex flex-wrap items-center justify-between gap-2">
          <span>Bạn có mã kích hoạt Huấn luyện viên?</span>
          <Link
            to="/activate-invite"
            className="font-medium text-white hover:text-[var(--color-cv-gold)] cv-transition"
          >
            Kích hoạt tại đây →
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
