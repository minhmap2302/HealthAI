import { useEffect, useState } from 'react';
import { fetchBackendHealth, type HealthStatusResponse } from '../api/healthClient';

export function DashboardPlaceholder() {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [data, setData] = useState<HealthStatusResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    let active = true;
    fetchBackendHealth()
      .then((res) => {
        if (!active) return;
        setData(res);
        setState('ready');
      })
      .catch((err: unknown) => {
        if (!active) return;
        setErrorMsg(err instanceof Error ? err.message : 'UNAVAILABLE');
        setState('error');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h1 className="text-2xl font-bold text-[#0F172A]">Tổng quan sức khỏe (F08 — G0 Bootstrap)</h1>
        <p className="mt-2 text-slate-700">
          Hiểu cơ thể – Sống khỏe mỗi ngày. Phiên bản G0 chỉ cung cấp khung hạ tầng cục bộ với dữ liệu giả lập; không chẩn đoán hay thay thế bác sĩ.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5" aria-live="polite">
        <h2 className="text-lg font-semibold mb-2">Trạng thái kết nối Backend</h2>
        {state === 'loading' && (
          <p className="text-slate-600">Đang kiểm tra kết nối máy chủ (/api/v1/health)...</p>
        )}
        {state === 'error' && (
          <div role="alert" className="rounded-lg bg-red-50 border border-red-200 p-3 text-[#B91C1C]">
            Không thể kết nối Backend ({errorMsg}). Chế độ nhập liệu thủ công sẽ hoạt động sau khi kết nối ổn định.
          </div>
        )}
        {state === 'ready' && data && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
              <dt className="text-slate-600">Dịch vụ</dt>
              <dd className="font-semibold text-[#15803D]">{data.service} ({data.status})</dd>
            </div>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
              <dt className="text-slate-600">Chế độ AI / Trợ lý F09</dt>
              <dd className="font-semibold text-[#B45309]">{data.aiMode} · F09: {data.f09Status}</dd>
            </div>
          </dl>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-lg font-semibold">Dữ liệu dinh dưỡng & chỉ số</h2>
        <p className="mt-1 text-slate-600">
          Chưa có dữ liệu dinh dưỡng hoặc cân nặng (chế độ khung G0 — không hiển thị số liệu giả định).
        </p>
      </div>
    </section>
  );
}

export function ModulePlaceholder({ code, title, description }: { code: string; title: string; description: string }) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
      <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-slate-100 text-slate-700">{code}</span>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-slate-700">{description}</p>
      <p className="text-sm text-[#B45309] pt-2">
        Trạng thái G0 Bootstrap: Khung giao diện chờ triển khai nghiệp vụ ở HM-DEV-002.
      </p>
    </section>
  );
}
