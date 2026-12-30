import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { activateCoachInvite, ApiProblemError } from '../api/authClient';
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
  TextInput
} from '../components/ui/Primitives';
import { isAtLeast18YearsOld } from './AuthPage';

const INVITE_VALUE_CARDS: readonly AuthValueCard[] = [
  {
    tag: 'Bảo mật lời mời',
    title: 'Mã kích hoạt dùng một lần (24h)',
    body: 'Mỗi lời mời Huấn luyện viên chỉ có hiệu lực duy nhất một lần và tự động vô hiệu sau khi kích hoạt.'
  },
  {
    tag: 'Đồng hành minh bạch',
    title: 'Truy cập theo sự đồng ý',
    body: 'Hồ sơ và nhật ký học viên chỉ hiển thị sau khi học viên chủ động bật quyền chia sẻ dữ liệu.'
  }
];

const INVITE_SAFETY_NOTES: readonly string[] = [
  'Yêu cầu từ đủ 18 tuổi cho mọi vai trò trên hệ thống',
  'Phạm vi tư vấn dinh dưỡng/thể hình phi y khoa — không chẩn đoán, không kê đơn'
];

/**
 * Public Coach Invitation Activation Screen (/activate-invite — CDL v1.3 Health Bento Space).
 * - Preserves ?token= query param reading (with manual input fallback).
 * - Uses accessible PasswordInput (UX-04), dark autofill (UX-05), standardized feedback (UX-07).
 * - Enforces 18+ birthDate, password confirmation, display name, and unchecked non-medical scope checkbox.
 */
export function ActivateInvitePage() {
  const [searchParams] = useSearchParams();
  const initialToken = searchParams.get('token') ?? '';

  const [token, setToken] = useState(initialToken);
  const [displayName, setDisplayName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nonMedicalScopeAcknowledged, setNonMedicalScopeAcknowledged] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [activatedMessage, setActivatedMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};
    if (!token.trim()) {
      nextErrors.token = 'Vui lòng nhập mã kích hoạt được Quản trị viên cung cấp.';
    }
    if (!displayName.trim()) {
      nextErrors.displayName = 'Vui lòng nhập tên hiển thị của Huấn luyện viên.';
    }
    if (!birthDate) {
      nextErrors.birthDate = 'Vui lòng nhập ngày sinh (bắt buộc từ đủ 18 tuổi).';
    } else if (!isAtLeast18YearsOld(birthDate)) {
      nextErrors.birthDate = 'Huấn luyện viên trên CaloViet bắt buộc phải từ đủ 18 tuổi trở lên.';
    }
    if (password.length < 8) {
      nextErrors.password = 'Mật khẩu mới phải có ít nhất 8 ký tự.';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Mật khẩu xác nhận không khớp.';
    }
    if (!nonMedicalScopeAcknowledged) {
      nextErrors.nonMedicalScopeAcknowledged =
        'Bạn cần xác nhận phạm vi tư vấn dinh dưỡng/thể hình phi y khoa để kích hoạt tài khoản.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setErrorMessage('Vui lòng kiểm tra lại thông tin kích hoạt trước khi gửi.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await activateCoachInvite({
        token: token.trim(),
        password,
        displayName: displayName.trim(),
        birthDate,
        nonMedicalScopeAcknowledged
      });
      setActivatedMessage(
        response.messageVi ??
          'Tài khoản Huấn luyện viên của bạn đã được kích hoạt thành công. Bạn có thể đăng nhập ngay bây giờ.'
      );
    } catch (err) {
      if (err instanceof ApiProblemError) {
        if (err.status === 410 || /EXPIRED|USED|INVALID_INVIT/i.test(err.errorCode)) {
          setErrorMessage(
            err.messageVi ||
              'Mã kích hoạt không hợp lệ, đã hết hạn 24 giờ hoặc đã được sử dụng. Vui lòng liên hệ Quản trị viên.'
          );
        } else {
          setErrorMessage(err.messageVi || 'Không thể kích hoạt tài khoản. Vui lòng thử lại.');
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

  return (
    <AuthShell
      eyebrow="Cổng kích hoạt Huấn luyện viên"
      headline="Hoàn tất kích hoạt tài khoản đồng hành"
      description="Nhập mã kích hoạt từ Quản trị viên, thiết lập mật khẩu riêng và xác nhận phạm vi tư vấn dinh dưỡng phi y khoa."
      valueCards={INVITE_VALUE_CARDS}
      safetyNotes={INVITE_SAFETY_NOTES}
      footerLeft={
        <Link to="/auth?mode=login" className="hover:text-white cv-transition">
          ← Quay lại đăng nhập
        </Link>
      }
    >
      {activatedMessage ? (
        <div className="space-y-5 py-6" role="status" aria-live="polite">
          <Badge tone="success">Kích hoạt thành công</Badge>
          <h2 className="text-[22px] sm:text-[24px] font-semibold text-white">
            Tài khoản Huấn luyện viên đã sẵn sàng
          </h2>
          <p className="text-[14px] text-[#B0B0B0] leading-relaxed">{activatedMessage}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <PillLink to="/auth?mode=login" variant="primary" size="lg">
              Đăng nhập ngay →
            </PillLink>
            <PillLink to="/" variant="secondary" size="lg">
              Về trang chủ
            </PillLink>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="brand">Huấn luyện viên (18+)</Badge>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E9E9E]">
              Hiệu lực 24 giờ
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white">
              Kích hoạt mã mời
            </h2>
            <p className="text-[13.5px] text-[#B0B0B0]">
              Thiết lập mật khẩu đăng nhập riêng và xác nhận phạm vi chuyên môn.
            </p>
          </div>

          {errorMessage && (
            <NotificationBanner tone="error">{errorMessage}</NotificationBanner>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-3.5"
            aria-busy={submitting}
            noValidate
          >
            <FormField
              id="invite-token"
              label="Mã kích hoạt dùng một lần"
              error={fieldErrors.token}
            >
              <TextInput
                id="invite-token"
                name="inviteToken"
                type="text"
                autoComplete="off"
                disabled={submitting}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Dán mã kích hoạt từ Quản trị viên"
                hasError={Boolean(fieldErrors.token)}
                aria-describedby={fieldErrors.token ? 'invite-token-error' : undefined}
                className="font-mono"
              />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <FormField
                id="invite-displayname"
                label="Tên hiển thị"
                error={fieldErrors.displayName}
              >
                <TextInput
                  id="invite-displayname"
                  name="coachDisplayName"
                  type="text"
                  maxLength={120}
                  autoComplete="name"
                  disabled={submitting}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Ví dụ: HLV Phạm Gia Huy"
                  hasError={Boolean(fieldErrors.displayName)}
                  aria-describedby={fieldErrors.displayName ? 'invite-displayname-error' : undefined}
                />
              </FormField>

              <FormField
                id="invite-birthdate"
                label="Ngày sinh (đủ 18 tuổi)"
                error={fieldErrors.birthDate}
              >
                <CaloVietDatePicker
                  id="invite-birthdate"
                  name="coachBirthDate"
                  disabled={submitting}
                  value={birthDate}
                  onChange={setBirthDate}
                  maxDate={getMaxAdultBirthDateIso()}
                  hasError={Boolean(fieldErrors.birthDate)}
                  ariaDescribedBy={fieldErrors.birthDate ? 'invite-birthdate-error' : undefined}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <FormField
                id="invite-password"
                label="Mật khẩu mới"
                error={fieldErrors.password}
              >
                <PasswordInput
                  id="invite-password"
                  name="newPassword"
                  autoComplete="new-password"
                  disabled={submitting}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 8 ký tự"
                  hasError={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? 'invite-password-error' : undefined}
                />
              </FormField>

              <FormField
                id="invite-confirm-password"
                label="Xác nhận mật khẩu"
                error={fieldErrors.confirmPassword}
              >
                <PasswordInput
                  id="invite-confirm-password"
                  name="confirmNewPassword"
                  autoComplete="new-password"
                  disabled={submitting}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu mới"
                  hasError={Boolean(fieldErrors.confirmPassword)}
                  aria-describedby={
                    fieldErrors.confirmPassword ? 'invite-confirm-password-error' : undefined
                  }
                />
              </FormField>
            </div>

            <fieldset className="rounded-[14px] border border-[#2C2C2C] bg-[#080808]/90 p-3.5 space-y-2">
              <legend className="px-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#E0E0E0]">
                Cam kết phạm vi chuyên môn (bắt buộc)
              </legend>
              <CheckboxTile
                checked={nonMedicalScopeAcknowledged}
                onChange={setNonMedicalScopeAcknowledged}
              >
                Tôi xác nhận vai trò huấn luyện viên dinh dưỡng/thể hình trên CaloViet không thay
                thế bác sĩ, không chẩn đoán hay kê đơn y khoa.
              </CheckboxTile>
              {fieldErrors.nonMedicalScopeAcknowledged && (
                <p aria-live="polite" className="text-[12px] text-[#FCA5A5]">
                  {fieldErrors.nonMedicalScopeAcknowledged}
                </p>
              )}
            </fieldset>

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
              {submitting ? 'Đang kích hoạt...' : 'Kích hoạt tài khoản Huấn luyện viên'}
            </Button>
          </form>
        </div>
      )}
    </AuthShell>
  );
}
