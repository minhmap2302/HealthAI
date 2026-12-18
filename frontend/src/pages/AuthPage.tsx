import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApiProblemError } from '../api/authClient';
import { useAuth } from '../auth/AuthContext';

export function AuthPage({ initialMode = 'login' }: { initialMode?: 'login' | 'register' }) {
  const { user, login, register, logout } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [ageConfirmed18Plus, setAgeConfirmed18Plus] = useState(false);
  const [coreConsentGranted, setCoreConsentGranted] = useState(false);
  const [aiVisionConsentGranted, setAiVisionConsentGranted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (mode === 'register') {
      const localErrors: Record<string, string> = {};
      if (!birthDate) localErrors.birthDate = 'Vui lòng nhập ngày sinh.';
      if (!ageConfirmed18Plus) localErrors.ageConfirmed18Plus = 'V1 chỉ dành cho người từ đủ 18 tuổi trở lên.';
      if (!coreConsentGranted) localErrors.coreConsentGranted = 'Bắt buộc đồng ý điều khoản dịch vụ cốt lõi.';
      if (Object.keys(localErrors).length > 0) {
        setFieldErrors(localErrors);
        setErrorMessage('Vui lòng kiểm tra lại thông tin đăng ký.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({
          email,
          password,
          birthDate,
          ageConfirmed18Plus,
          coreConsentGranted,
          aiVisionConsentGranted,
          policyVersion: 'v1.0'
        });
      }
      navigate('/dashboard');
    } catch (err) {
      if (err instanceof ApiProblemError) {
        setErrorMessage(err.messageVi);
        setFieldErrors(err.fieldErrors);
      } else {
        setErrorMessage('Không thể kết nối máy chủ xác thực. Vui lòng thử lại.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (user) {
    return (
      <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-4 max-w-lg mx-auto">
        <h1 className="text-xl font-bold text-[#0F172A]">Phiên đăng nhập CaloViet</h1>
        <p className="text-base text-slate-700">
          Đã đăng nhập: <span className="font-semibold">{user.email}</span>
        </p>
        <p className="text-sm text-slate-600">Trạng thái: Người trưởng thành 18+ · Tài khoản {user.accountStatus}</p>
        <button
          type="button"
          onClick={() => void logout()}
          className="min-h-[44px] px-4 py-2 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-700"
        >
          Đăng xuất
        </button>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5 max-w-lg mx-auto">
      <header className="space-y-1">
        <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-emerald-100 text-[#15803D]">
          CaloViet · F01 · Dành cho người trưởng thành 18+
        </span>
        <h1 className="text-2xl font-bold text-[#0F172A]">
          {mode === 'login' ? 'Đăng nhập tài khoản' : 'Đăng ký tài khoản mới'}
        </h1>
      </header>

      <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Chọn chế độ xác thực">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          onClick={() => { setMode('login'); setErrorMessage(null); setFieldErrors({}); }}
          className={`min-h-[44px] rounded-lg font-medium border ${mode === 'login' ? 'bg-[#15803D] text-white border-[#15803D]' : 'bg-white text-slate-700 border-slate-300'}`}
        >
          Đăng nhập
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          onClick={() => { setMode('register'); setErrorMessage(null); setFieldErrors({}); }}
          className={`min-h-[44px] rounded-lg font-medium border ${mode === 'register' ? 'bg-[#15803D] text-white border-[#15803D]' : 'bg-white text-slate-700 border-slate-300'}`}
        >
          Đăng ký 18+
        </button>
      </div>

      {errorMessage && (
        <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-[#B91C1C] text-sm">
          {errorMessage}
        </div>
      )}

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4" noValidate>
        <div>
          <label htmlFor="auth-email" className="block text-sm font-medium text-slate-800 mb-1">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ban@example.vn"
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 text-base"
          />
          {fieldErrors.email && <p className="text-xs text-[#B91C1C] mt-1">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-sm font-medium text-slate-800 mb-1">
            Mật khẩu
          </label>
          <input
            id="auth-password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Tối thiểu 8 ký tự"
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 text-base"
          />
          {fieldErrors.password && <p className="text-xs text-[#B91C1C] mt-1">{fieldErrors.password}</p>}
        </div>

        {mode === 'register' && (
          <>
            <div>
              <label htmlFor="auth-birthdate" className="block text-sm font-medium text-slate-800 mb-1">
                Ngày sinh (bắt buộc từ đủ 18 tuổi)
              </label>
              <input
                id="auth-birthdate"
                type="date"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 text-base"
              />
              {fieldErrors.birthDate && <p className="text-xs text-[#B91C1C] mt-1">{fieldErrors.birthDate}</p>}
            </div>

            <label className="flex items-start gap-3 min-h-[44px] cursor-pointer text-sm text-slate-800">
              <input
                type="checkbox"
                checked={ageConfirmed18Plus}
                onChange={(e) => setAgeConfirmed18Plus(e.target.checked)}
                className="mt-1 h-5 w-5"
              />
              <span>Tôi xác nhận mình từ đủ 18 tuổi trở lên (bắt buộc cho phiên bản V1).</span>
            </label>
            {fieldErrors.ageConfirmed18Plus && <p className="text-xs text-[#B91C1C]">{fieldErrors.ageConfirmed18Plus}</p>}

            <label className="flex items-start gap-3 min-h-[44px] cursor-pointer text-sm text-slate-800">
              <input
                type="checkbox"
                checked={coreConsentGranted}
                onChange={(e) => setCoreConsentGranted(e.target.checked)}
                className="mt-1 h-5 w-5"
              />
              <span>Tôi đồng ý điều khoản dịch vụ và xử lý dữ liệu cốt lõi (bắt buộc, phiên bản v1.0).</span>
            </label>
            {fieldErrors.coreConsentGranted && <p className="text-xs text-[#B91C1C]">{fieldErrors.coreConsentGranted}</p>}

            <label className="flex items-start gap-3 min-h-[44px] cursor-pointer text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <input
                type="checkbox"
                checked={aiVisionConsentGranted}
                onChange={(e) => setAiVisionConsentGranted(e.target.checked)}
                className="mt-1 h-5 w-5"
              />
              <span>
                (Tùy chọn) Tôi đồng ý gửi ảnh bữa ăn đã xóa siêu dữ liệu EXIF để AI gợi ý món ăn. Không lưu ảnh gốc mặc định; có thể tắt bất kỳ lúc nào.
              </span>
            </label>
          </>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[44px] px-4 py-2 rounded-lg bg-[#15803D] text-white font-semibold hover:bg-emerald-800 disabled:opacity-60"
        >
          {submitting ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
        </button>
      </form>
    </section>
  );
}
