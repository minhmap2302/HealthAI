import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  formatProfessionalCategory,
  PROFESSIONAL_CATEGORY_OPTIONS,
  type ProfessionalCategory
} from '../api/adminClient';
import {
  ApiProblemError,
  getHomeRouteForRole,
  resolveUserRole
} from '../api/authClient';
import {
  formatDateTimeVn,
  submitPublicCoachApplication,
  type CoachApplicationResponse
} from '../api/coachApplicationClient';
import {
  validateReferralToken,
  type ReferralValidationResponse
} from '../api/referralClient';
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
  SelectInput,
  StateBanner,
  TextAreaInput,
  TextInput
} from '../components/ui/Primitives';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
  initialRegisterTrack?: 'CLIENT' | 'COACH_APPLICATION';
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
 * Canonical Authentication & Self-Service Registration Page — CDL v1.3 (Health Bento Space).
 * - UX-01..UX-07 preserved 100%.
 * - HM-CR-004 P1: Registration choice ("Đăng ký người dùng" vs "Đăng ký làm huấn luyện viên"),
 *   optional Client referral token (?ref=<token> + validation preview + explicit independent escape),
 *   and public Coach application (creates CLIENT account + PENDING_REVIEW application atomically).
 */
export function AuthPage({ initialMode, initialRegisterTrack = 'CLIENT' }: AuthPageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, login, register, logout, sessionNotice, clearSessionNotice } = useAuth();

  // UX-01: Single source of truth derived from current URL (query param -> pathname -> initialMode)
  const queryMode = searchParams.get('mode');
  const queryRef = searchParams.get('ref') ?? '';
  const mode: 'login' | 'register' =
    queryMode === 'register'
      ? 'register'
      : queryMode === 'login'
        ? 'login'
        : location.pathname === '/register' || location.pathname === '/apply-coach'
          ? 'register'
          : location.pathname === '/login'
            ? 'login'
            : initialMode ?? 'login';

  const [registerTrack, setRegisterTrack] = useState<'CLIENT' | 'COACH_APPLICATION'>(
    location.pathname === '/apply-coach' ? 'COACH_APPLICATION' : initialRegisterTrack
  );

  // UX-03: Strictly isolated Login credential state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // UX-03: Strictly isolated Client Registration state
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [ageConfirmed18Plus, setAgeConfirmed18Plus] = useState(false);
  const [coreConsentGranted, setCoreConsentGranted] = useState(false);
  const [aiVisionConsentGranted, setAiVisionConsentGranted] = useState(false);

  // Optional Client referral state (never persisted in browser storage)
  const [referralToken, setReferralToken] = useState(queryRef);
  const [referralChecking, setReferralChecking] = useState(false);
  const [referralPreview, setReferralPreview] = useState<ReferralValidationResponse | null>(null);
  const [referralError, setReferralError] = useState<string | null>(null);

  // Strictly isolated Public Coach Application state
  const [coachEmail, setCoachEmail] = useState('');
  const [coachPassword, setCoachPassword] = useState('');
  const [coachDisplayName, setCoachDisplayName] = useState('');
  const [coachBirthDate, setCoachBirthDate] = useState('');
  const [coachCategory, setCoachCategory] = useState<ProfessionalCategory>('PERSONAL_TRAINER');
  const [coachQualifications, setCoachQualifications] = useState('');
  const [coachBio, setCoachBio] = useState('');
  const [coachAge18, setCoachAge18] = useState(false);
  const [coachCoreConsent, setCoachCoreConsent] = useState(false);
  const [coachNonMedicalAck, setCoachNonMedicalAck] = useState(false);
  const [submittedApplication, setSubmittedApplication] = useState<CoachApplicationResponse | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [noticeDismissed, setNoticeDismissed] = useState(false);

  // Re-arm notice display if a fresh session-revocation notice arrives from AuthContext
  useEffect(() => {
    if (sessionNotice) setNoticeDismissed(false);
  }, [sessionNotice]);

  // Auto-validate referral token when arriving via /register?ref=<token> and scrub raw token from URL
  useEffect(() => {
    const trimmed = queryRef.trim();
    if (!trimmed || mode !== 'register') return;
    setReferralToken(trimmed);
    if (typeof window !== 'undefined' && window.location.search.includes('ref=')) {
      const cleanParams = new URLSearchParams(window.location.search);
      cleanParams.delete('ref');
      const nextSearch = cleanParams.toString();
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`
      );
    }
    let active = true;
    setReferralChecking(true);
    setReferralError(null);
    setReferralPreview(null);
    validateReferralToken(trimmed)
      .then((res) => {
        if (!active) return;
        setReferralPreview(res);
      })
      .catch((err) => {
        if (!active) return;
        setReferralPreview(null);
        setReferralError(
          err instanceof ApiProblemError
            ? err.messageVi
            : 'Mã giới thiệu không hợp lệ, đã hết hạn hoặc đã được sử dụng.'
        );
      })
      .finally(() => {
        if (active) setReferralChecking(false);
      });
    return () => {
      active = false;
    };
  }, [queryRef, mode]);

  // UX-02: Scope login-required location notice exclusively to login mode & suppress once user switches modes
  const locationState = (location.state as AuthLocationState | null) ?? null;
  const activeNotice =
    mode === 'login' && !noticeDismissed ? (sessionNotice ?? locationState?.notice ?? null) : null;

  function switchMode(nextMode: 'login' | 'register') {
    if (nextMode === mode) return;
    setErrorMessage(null);
    setFieldErrors({});
    setSubmittedApplication(null);
    setNoticeDismissed(true);
    clearSessionNotice();
    navigate(`/auth?mode=${nextMode}`, { state: null });
  }

  function switchRegisterTrack(nextTrack: 'CLIENT' | 'COACH_APPLICATION') {
    if (nextTrack === registerTrack) return;
    setErrorMessage(null);
    setFieldErrors({});
    setSubmittedApplication(null);
    setRegisterTrack(nextTrack);
  }

  async function handleValidateReferral() {
    const trimmed = referralToken.trim();
    if (!trimmed) {
      setReferralPreview(null);
      setReferralError(null);
      return;
    }
    setReferralChecking(true);
    setReferralError(null);
    setReferralPreview(null);
    try {
      const res = await validateReferralToken(trimmed);
      setReferralPreview(res);
    } catch (err) {
      setReferralError(
        err instanceof ApiProblemError
          ? err.messageVi
          : 'Mã giới thiệu không hợp lệ, đã hết hạn, đã thu hồi hoặc đã được sử dụng.'
      );
    } finally {
      setReferralChecking(false);
    }
  }

  function handleClearReferralForIndependent() {
    setReferralToken('');
    setReferralPreview(null);
    setReferralError(null);
    setErrorMessage(null);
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

    const trimmedRef = referralToken.trim();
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
        policyVersion: 'v1.0',
        ...(trimmedRef ? { referralToken: trimmedRef } : {})
      });
      const targetRoute = getHomeRouteForRole(resolveUserRole(registeredUser));
      navigate(targetRoute, { replace: true });
    } catch (err) {
      if (err instanceof ApiProblemError) {
        if (err.status === 410 || err.errorCode === 'REFERRAL_INVALID_OR_EXPIRED') {
          setReferralPreview(null);
          setReferralError(err.messageVi);
          setErrorMessage(
            err.messageVi ||
              'Mã giới thiệu không hợp lệ, đã hết hạn hoặc đã được sử dụng. Tài khoản chưa được tạo — bạn có thể xóa mã để đăng ký ở chế độ Độc lập.'
          );
        } else {
          setErrorMessage(err.messageVi || 'Yêu cầu đăng ký không thành công.');
        }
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

  async function handleCoachApplicationSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    clearSessionNotice();

    const nextErrors: Record<string, string> = {};
    if (!coachEmail.trim() || !coachEmail.includes('@')) {
      nextErrors.email = 'Vui lòng nhập địa chỉ email hợp lệ.';
    }
    if (coachPassword.length < 8) {
      nextErrors.password = 'Mật khẩu phải có ít nhất 8 ký tự.';
    }
    if (!coachDisplayName.trim()) {
      nextErrors.displayName = 'Vui lòng nhập tên hiển thị của Huấn luyện viên.';
    }
    if (!coachBirthDate) {
      nextErrors.birthDate = 'Vui lòng chọn ngày sinh đầy đủ (từ đủ 18 tuổi).';
    } else if (!isAtLeast18YearsOld(coachBirthDate)) {
      nextErrors.birthDate = 'Huấn luyện viên trên CaloViet bắt buộc từ đủ 18 tuổi trở lên.';
    }
    if (coachQualifications.trim().length < 10) {
      nextErrors.qualificationsSummary =
        'Vui lòng mô tả kinh nghiệm / chứng chỉ chuyên môn ít nhất 10 ký tự.';
    }
    if (!coachAge18) nextErrors.ageConfirmed18Plus = 'Bạn cần xác nhận từ đủ 18 tuổi.';
    if (!coachCoreConsent) nextErrors.coreConsentGranted = 'Cần đồng ý điều khoản dịch vụ cốt lõi.';
    if (!coachNonMedicalAck) {
      nextErrors.nonMedicalScopeAcknowledged =
        'Bạn cần cam kết phạm vi tư vấn dinh dưỡng/thể hình phi y khoa.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorMessage('Vui lòng kiểm tra lại thông tin đơn đăng ký Huấn luyện viên.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitPublicCoachApplication({
        email: coachEmail.trim(),
        password: coachPassword,
        displayName: coachDisplayName.trim(),
        birthDate: coachBirthDate,
        ageConfirmed18Plus: coachAge18,
        coreConsentGranted: coachCoreConsent,
        professionalCategory: coachCategory,
        bio: coachBio.trim() || null,
        qualificationsSummary: coachQualifications.trim(),
        nonMedicalScopeAcknowledged: coachNonMedicalAck
      });
      setSubmittedApplication(created);
    } catch (err) {
      if (err instanceof ApiProblemError) {
        setErrorMessage(err.messageVi || 'Không thể gửi đơn đăng ký Huấn luyện viên lúc này.');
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
            {mode === 'login'
              ? 'Xác thực an toàn'
              : registerTrack === 'COACH_APPLICATION'
                ? 'Đơn Huấn luyện viên (18+)'
                : 'Khách hàng 18+'}
          </span>
        </div>

        {/* HM-CR-004 P1: Registration Role Choice (Pill Toggle — zero <select> on default Client register) */}
        {mode === 'register' && !submittedApplication && (
          <div
            role="radiogroup"
            aria-label="Chọn loại đăng ký tài khoản"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-[14px] border border-[#2B2B2B] bg-[#0A0A0A] p-1.5"
          >
            <button
              type="button"
              role="radio"
              aria-checked={registerTrack === 'CLIENT'}
              onClick={() => switchRegisterTrack('CLIENT')}
              className={`min-h-[40px] rounded-[10px] px-3 py-2 text-[13px] font-medium cv-transition cursor-pointer ${
                registerTrack === 'CLIENT'
                  ? 'bg-white text-[#050505]'
                  : 'text-[#B0B0B0] hover:bg-[#171717] hover:text-white'
              }`}
            >
              Đăng ký người dùng
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={registerTrack === 'COACH_APPLICATION'}
              onClick={() => switchRegisterTrack('COACH_APPLICATION')}
              className={`min-h-[40px] rounded-[10px] px-3 py-2 text-[13px] font-medium cv-transition cursor-pointer ${
                registerTrack === 'COACH_APPLICATION'
                  ? 'bg-white text-[#050505]'
                  : 'text-[#B0B0B0] hover:bg-[#171717] hover:text-white'
              }`}
            >
              Đăng ký làm huấn luyện viên
            </button>
          </div>
        )}

        <div className="space-y-1">
          <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white">
            {mode === 'login'
              ? 'Chào mừng trở lại CaloViet'
              : registerTrack === 'COACH_APPLICATION'
                ? 'Nộp đơn làm Huấn luyện viên'
                : 'Tạo tài khoản CaloViet'}
          </h2>
          <p className="text-[13.5px] text-[#B0B0B0] leading-relaxed">
            {mode === 'login'
              ? 'Đăng nhập bằng email và mật khẩu để truy cập đúng không gian vai trò của bạn.'
              : registerTrack === 'COACH_APPLICATION'
                ? 'Tài khoản sẽ bắt đầu ở chế độ Khách hàng cho đến khi Quản trị viên phê duyệt đơn chuyên môn của bạn.'
                : 'Dành cho người từ đủ 18 tuổi. Tự đăng ký công khai tạo tài khoản Khách hàng độc lập hoặc gắn mã giới thiệu từ Huấn luyện viên.'}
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
        ) : registerTrack === 'COACH_APPLICATION' ? (
          submittedApplication ? (
            <div className="space-y-4 py-2" role="status" aria-live="polite">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="warning">Đang chờ xét duyệt</Badge>
                <Badge tone="neutral">Vai trò hiện tại: Khách hàng</Badge>
              </div>
              <h3 className="text-[18px] font-semibold text-white">
                Đã tiếp nhận đơn đăng ký Huấn luyện viên
              </h3>
              <p className="text-[13.5px] text-[#B0B0B0] leading-relaxed">
                Đơn của <strong className="text-white">{submittedApplication.applicantDisplayName || submittedApplication.applicantEmail}</strong>{' '}
                (chuyên môn: <strong className="text-white">{formatProfessionalCategory(submittedApplication.professionalCategory)}</strong>)
                đã được gửi tới Quản trị viên lúc{' '}
                <span className="cv-tabular text-white">{formatDateTimeVn(submittedApplication.submittedAt)}</span>.
                Tài khoản của bạn hiện hoạt động ở chế độ Khách hàng cho đến khi được phê duyệt.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Button variant="primary" size="md" onClick={() => switchMode('login')}>
                  Đăng nhập theo dõi đơn →
                </Button>
              </div>
            </div>
          ) : (
            <form
              key="coach-application-form"
              onSubmit={handleCoachApplicationSubmit}
              className="space-y-3.5"
              aria-busy={submitting}
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <FormField id="coach-app-email" label="Email" error={fieldErrors.email}>
                  <TextInput
                    id="coach-app-email"
                    name="coachAppEmail"
                    type="email"
                    autoComplete="email"
                    disabled={submitting}
                    value={coachEmail}
                    onChange={(e) => setCoachEmail(e.target.value)}
                    placeholder="coach@example.vn"
                    hasError={Boolean(fieldErrors.email)}
                  />
                </FormField>

                <FormField id="coach-app-password" label="Mật khẩu" error={fieldErrors.password}>
                  <PasswordInput
                    id="coach-app-password"
                    name="coachAppPassword"
                    autoComplete="new-password"
                    disabled={submitting}
                    value={coachPassword}
                    onChange={(e) => setCoachPassword(e.target.value)}
                    placeholder="Tối thiểu 8 ký tự"
                    hasError={Boolean(fieldErrors.password)}
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <FormField id="coach-app-displayname" label="Tên hiển thị" error={fieldErrors.displayName}>
                  <TextInput
                    id="coach-app-displayname"
                    name="coachAppDisplayName"
                    type="text"
                    maxLength={120}
                    autoComplete="name"
                    disabled={submitting}
                    value={coachDisplayName}
                    onChange={(e) => setCoachDisplayName(e.target.value)}
                    placeholder="Ví dụ: HLV Trần Minh Quân"
                    hasError={Boolean(fieldErrors.displayName)}
                  />
                </FormField>

                <FormField id="coach-app-birthdate" label="Ngày sinh (đủ 18 tuổi)" error={fieldErrors.birthDate}>
                  <CaloVietDatePicker
                    id="coach-app-birthdate"
                    name="coachAppBirthDate"
                    disabled={submitting}
                    value={coachBirthDate}
                    onChange={setCoachBirthDate}
                    maxDate={getMaxAdultBirthDateIso()}
                    hasError={Boolean(fieldErrors.birthDate)}
                  />
                </FormField>
              </div>

              <FormField id="coach-app-category" label="Phân loại chuyên môn">
                <SelectInput
                  id="coach-app-category"
                  value={coachCategory}
                  onChange={(e) => setCoachCategory(e.target.value as ProfessionalCategory)}
                  disabled={submitting}
                >
                  {PROFESSIONAL_CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </SelectInput>
              </FormField>

              <FormField
                id="coach-app-qualifications"
                label="Kinh nghiệm & chứng chỉ chuyên môn (10–500 ký tự)"
                error={fieldErrors.qualificationsSummary}
              >
                <TextAreaInput
                  id="coach-app-qualifications"
                  rows={3}
                  maxLength={500}
                  disabled={submitting}
                  value={coachQualifications}
                  onChange={(e) => setCoachQualifications(e.target.value)}
                  placeholder="Mô tả chứng chỉ, kinh nghiệm hướng dẫn dinh dưỡng/thể hình phi lâm sàng..."
                  hasError={Boolean(fieldErrors.qualificationsSummary)}
                />
              </FormField>

              <FormField id="coach-app-bio" label="Giới thiệu ngắn (tùy chọn)">
                <TextAreaInput
                  id="coach-app-bio"
                  rows={2}
                  maxLength={500}
                  disabled={submitting}
                  value={coachBio}
                  onChange={(e) => setCoachBio(e.target.value)}
                  placeholder="Phong cách đồng hành cùng học viên..."
                />
              </FormField>

              <fieldset className="space-y-2 rounded-[14px] border border-[#2C2C2C] bg-[#080808]/90 p-3.5">
                <legend className="px-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#E0E0E0]">
                  Xác nhận độ tuổi &amp; Cam kết phi y khoa
                </legend>

                <CheckboxTile checked={coachAge18} onChange={setCoachAge18}>
                  Tôi xác nhận từ đủ <strong className="text-white">18 tuổi</strong> trở lên.
                </CheckboxTile>

                <CheckboxTile checked={coachCoreConsent} onChange={setCoachCoreConsent}>
                  Tôi đồng ý xử lý dữ liệu dịch vụ cốt lõi (bắt buộc).
                </CheckboxTile>

                <CheckboxTile checked={coachNonMedicalAck} onChange={setCoachNonMedicalAck}>
                  Tôi cam kết vai trò Huấn luyện viên trên CaloViet là hỗ trợ dinh dưỡng/thể hình
                  phi y khoa — không chẩn đoán bệnh, không kê đơn hay thay thế bác sĩ.
                </CheckboxTile>
              </fieldset>

              <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
                {submitting ? 'Đang gửi đơn...' : 'Gửi đơn đăng ký Huấn luyện viên'}
              </Button>
            </form>
          )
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

            {/* Optional Coach Referral Code */}
            <div className="space-y-2 rounded-[14px] border border-[#2B2B2B] bg-[#090909]/90 p-3.5">
              <div className="flex items-end gap-2">
                <div className="flex-1 min-w-0">
                  <FormField
                    id="register-referral-token"
                    label="Mã giới thiệu Huấn luyện viên (tùy chọn)"
                    hint="Để trống nếu bạn muốn đăng ký sử dụng ở chế độ Độc lập."
                  >
                    <TextInput
                      id="register-referral-token"
                      name="referralToken"
                      type="text"
                      autoComplete="off"
                      disabled={submitting || referralChecking}
                      value={referralToken}
                      onChange={(e) => {
                        setReferralToken(e.target.value);
                        setReferralPreview(null);
                        setReferralError(null);
                      }}
                      placeholder="Dán mã giới thiệu nếu có..."
                      className="font-mono"
                    />
                  </FormField>
                </div>
                {referralToken.trim().length > 0 && (
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={submitting || referralChecking}
                    onClick={() => void handleValidateReferral()}
                    className="mb-5 shrink-0"
                  >
                    {referralChecking ? 'Đang kiểm tra...' : 'Kiểm tra mã'}
                  </Button>
                )}
              </div>

              {referralPreview && (
                <div
                  role="status"
                  className="rounded-[10px] border border-[var(--color-cv-success-border)] bg-[var(--color-cv-success-bg)]/70 p-3 text-[12.5px] space-y-1 text-[var(--color-cv-success-ink)]"
                >
                  <p className="font-semibold">
                    Mã giới thiệu hợp lệ — Huấn luyện viên: {referralPreview.coachDisplayName} (
                    {formatProfessionalCategory(referralPreview.coachCategory)})
                  </p>
                  <p className="text-[#D4D4D4]">
                    Mã giới thiệu chỉ tạo đề xuất kết nối sau khi đăng ký; quyền chia sẻ dữ liệu sức
                    khỏe vẫn tắt mặc định và do bạn chủ động bật sau.
                  </p>
                </div>
              )}

              {referralError && (
                <StateBanner
                  kind="restricted"
                  title="Mã giới thiệu không thể sử dụng"
                  message={referralError}
                  action={
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handleClearReferralForIndependent}
                    >
                      Tiếp tục đăng ký Độc lập
                    </Button>
                  }
                />
              )}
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
