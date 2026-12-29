import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { type UserSummary } from '../api/authClient';
import { AuthProvider } from '../auth/AuthContext';

const FORBIDDEN_INTERNAL_CODES = /\b(F05|F09|MOCK_ONLY|LOCKED|HM-CR-003|UFT-01|HTTP_500)\b/i;

function makeUser(overrides: Partial<UserSummary>): UserSummary {
  return {
    id: 1,
    email: 'client@example.vn',
    displayName: 'Nguyễn Minh Anh',
    role: 'CLIENT',
    accountStatus: 'ACTIVE',
    ageConfirmed18Plus: true,
    consents: [],
    eligibility: {
      ageBand: 'ADULT_18_PLUS',
      isSyntheticDemo: false,
      policyVersion: 'cr2-v1',
      capabilities: {
        adultHealthCalculator: true,
        weightLossGoal: true,
        neutralNutritionLog: true,
        aiVisionScan: false,
        aiCompanion: false,
        guardianWorkflow: false
      }
    },
    ...overrides
  };
}

describe('HM-UFT-01-FE Functional, RBAC, Admin & P4 Copy Verification', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Landing Page with approved P4 headline, ParticleField, real auth CTAs, and zero internal codes', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /Hiểu cơ thể\. Làm chủ dinh dưỡng\./i })
    ).toBeInTheDocument();
    expect(screen.getByTestId('caloviet-particle-field')).toBeInTheDocument();
    expect(container.querySelectorAll('a[href*="/preview"]').length).toBe(0);
    expect(container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
  });

  it('redirects ADMIN, COACH, and CLIENT to their respective workspaces after login', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    // 1) ADMIN login -> /admin/users
    fetchSpy
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            accessToken: 'jwt-admin',
            tokenType: 'Bearer',
            expiresInSeconds: 900,
            user: makeUser({ id: 10, email: 'admin@caloviet.vn', displayName: 'Quản trị viên', role: 'ADMIN' })
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ items: [], total: 0 }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      );

    const { container, unmount } = render(
      <MemoryRouter initialEntries={['/auth?mode=login']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'admin@caloviet.vn' } });
    fireEvent.change(screen.getByLabelText(/Mật khẩu/i), { target: { value: 'AdminPass123!' } });
    fireEvent.click(screen.getByRole('button', { name: /^Đăng nhập$/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /Quản lý Tài khoản/i })).toBeInTheDocument();
    });
    expect(container.querySelectorAll('canvas').length).toBe(0);
    unmount();

    // 2) COACH login -> /coach (followed by live /api/v1/auth/me check)
    const coachUser = makeUser({ id: 20, email: 'coach@caloviet.vn', displayName: 'HLV Gia Huy', role: 'COACH' });
    fetchSpy
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            accessToken: 'jwt-coach',
            tokenType: 'Bearer',
            expiresInSeconds: 900,
            user: coachUser
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify(coachUser), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      );

    const coachRender = render(
      <MemoryRouter initialEntries={['/auth?mode=login']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'coach@caloviet.vn' } });
    fireEvent.change(screen.getByLabelText(/Mật khẩu/i), { target: { value: 'CoachPass123!' } });
    fireEvent.click(screen.getByRole('button', { name: /^Đăng nhập$/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /Xin chào, HLV Gia Huy/i })).toBeInTheDocument();
    });
    expect(screen.getAllByText(/Chưa có học viên nào được phân công/i).length).toBeGreaterThanOrEqual(1);
    expect(coachRender.container.querySelectorAll('canvas').length).toBe(0);
    expect(coachRender.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
    coachRender.unmount();

    // 3) CLIENT login -> /dashboard
    fetchSpy
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            accessToken: 'jwt-client-login',
            tokenType: 'Bearer',
            expiresInSeconds: 900,
            user: makeUser({ id: 35, email: 'client@caloviet.vn', displayName: 'Minh Anh', role: 'CLIENT' })
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            status: 'UP',
            service: 'healthmate-api',
            aiMode: 'MOCK_ONLY',
            f09Status: 'LOCKED',
            v1Scope: 'ADULT_18_PLUS_ONLY',
            timestamp: '2026-12-28T00:00:00Z'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      );

    const clientLoginRender = render(
      <MemoryRouter initialEntries={['/auth?mode=login']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'client@caloviet.vn' } });
    fireEvent.change(screen.getByLabelText(/Mật khẩu/i), { target: { value: 'ClientPass123!' } });
    fireEvent.click(screen.getByRole('button', { name: /^Đăng nhập$/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /Tổng quan sức khỏe/i })).toBeInTheDocument();
    });
    expect(clientLoginRender.container.querySelectorAll('canvas').length).toBe(0);
    expect(clientLoginRender.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
    clientLoginRender.unmount();
  });

  it('enforces RBAC RoleGuard redirects for unauthenticated and cross-role navigation', async () => {
    // Unauthenticated user visiting /admin/users -> redirected to /auth
    const unauth = render(
      <MemoryRouter initialEntries={['/admin/users']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Chào mừng trở lại CaloViet/i })).toBeInTheDocument();
    unauth.unmount();

    // CLIENT user visiting /admin/users -> redirected to /dashboard
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: 'UP',
          service: 'healthmate-api',
          aiMode: 'MOCK_ONLY',
          f09Status: 'LOCKED',
          v1Scope: 'ADULT_18_PLUS_ONLY',
          timestamp: '2026-12-28T00:00:00Z'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const clientUser = makeUser({ id: 30, email: 'member@caloviet.vn', role: 'CLIENT' });
    const clientRender = render(
      <MemoryRouter initialEntries={['/admin/users']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-client">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /Tổng quan sức khỏe/i })).toBeInTheDocument();
    });
    expect(screen.getByText(/không thuộc phạm vi vai trò tài khoản hiện tại/i)).toBeInTheDocument();
    expect(clientRender.container.querySelectorAll('canvas').length).toBe(0);
    expect(clientRender.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
    clientRender.unmount();
  });

  it('validates Coach Invite Activation form (18+, non-medical scope checkbox) and submits cleanly', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          accountStatus: 'ACTIVE',
          role: 'COACH',
          messageVi: 'Kích hoạt tài khoản Huấn luyện viên thành công.'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <MemoryRouter initialEntries={['/activate-invite?token=tok-abc-123']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    const tokenInput = screen.getByLabelText(/Mã kích hoạt dùng một lần/i) as HTMLInputElement;
    expect(tokenInput.value).toBe('tok-abc-123');

    const scopeCheckbox = screen.getByRole('checkbox');
    expect(scopeCheckbox).not.toBeChecked();

    // Under-18 birthDate + unchecked scope must be blocked client-side
    fireEvent.change(screen.getByLabelText(/Tên hiển thị/i), { target: { value: 'HLV Minh Khôi' } });
    fireEvent.change(screen.getByLabelText(/Ngày sinh/i), { target: { value: '2015-05-10' } });
    fireEvent.change(screen.getByLabelText(/^Mật khẩu mới$/i), { target: { value: 'CoachStrong123!' } });
    fireEvent.change(screen.getByLabelText(/Xác nhận mật khẩu/i), { target: { value: 'CoachStrong123!' } });
    fireEvent.click(screen.getByRole('button', { name: /Kích hoạt tài khoản Huấn luyện viên/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/kiểm tra lại thông tin kích hoạt/i);
    });
    expect(screen.getByText(/từ đủ 18 tuổi trở lên/i)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();

    // Valid adult birthDate + checked scope submits to /api/v1/auth/activate-invite
    fireEvent.change(screen.getByLabelText(/Ngày sinh/i), { target: { value: '1994-06-15' } });
    fireEvent.click(scopeCheckbox);
    fireEvent.click(screen.getByRole('button', { name: /Kích hoạt tài khoản Huấn luyện viên/i }));

    await waitFor(() => {
      expect(screen.getByText(/Tài khoản Huấn luyện viên đã sẵn sàng/i)).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [calledUrl, calledInit] = fetchSpy.mock.calls[0];
    expect(String(calledUrl)).toContain('/api/v1/auth/activate-invite');
    expect(JSON.parse(String(calledInit?.body))).toMatchObject({
      token: 'tok-abc-123',
      displayName: 'HLV Minh Khôi',
      birthDate: '1994-06-15',
      nonMedicalScopeAcknowledged: true
    });
  });

  it('displays clear Vietnamese error on expired/used invite token and omits role selector on public register', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: 410,
          errorCode: 'INVITATION_INVALID_OR_EXPIRED',
          requestId: 'req-exp-1',
          messageVi: 'Mã kích hoạt đã hết hạn hoặc đã được sử dụng.'
        }),
        { status: 410, headers: { 'Content-Type': 'application/problem+json' } }
      )
    );

    const inviteView = render(
      <MemoryRouter initialEntries={['/activate-invite?token=expired-tok']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Tên hiển thị/i), { target: { value: 'HLV Test' } });
    fireEvent.change(screen.getByLabelText(/Ngày sinh/i), { target: { value: '1990-01-01' } });
    fireEvent.change(screen.getByLabelText(/^Mật khẩu mới$/i), { target: { value: 'StrongPass123!' } });
    fireEvent.change(screen.getByLabelText(/Xác nhận mật khẩu/i), { target: { value: 'StrongPass123!' } });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Kích hoạt tài khoản Huấn luyện viên/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/hết hạn hoặc đã được sử dụng/i);
    });
    inviteView.unmount();

    // Public register page must never expose a Role <select>
    const regView = render(
      <MemoryRouter initialEntries={['/auth?mode=register']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );
    expect(regView.container.querySelectorAll('select').length).toBe(0);
    regView.unmount();
  });

  it('powers Admin user listing, self-suspend protection, Coach provisioning modal, and user suspension', async () => {
    const adminUser = makeUser({
      id: 1,
      email: 'admin@caloviet.vn',
      displayName: 'Admin Chính',
      role: 'ADMIN'
    });

    const initialList = [
      {
        id: 1,
        email: 'admin@caloviet.vn',
        displayName: 'Admin Chính',
        role: 'ADMIN',
        accountStatus: 'ACTIVE',
        createdAt: '2026-12-20T08:00:00Z'
      },
      {
        id: 2,
        email: 'member1@caloviet.vn',
        displayName: 'Trần Quốc Bảo',
        role: 'CLIENT',
        accountStatus: 'ACTIVE',
        createdAt: '2026-12-21T09:30:00Z'
      }
    ];

    const afterProvisionList = [
      ...initialList,
      {
        id: 3,
        email: 'coach.new@caloviet.vn',
        displayName: 'HLV Lan Phương',
        role: 'COACH',
        accountStatus: 'INVITED',
        professionalCategory: 'NUTRITION_PROFESSIONAL',
        createdAt: '2026-12-28T10:00:00Z'
      }
    ];

    const afterSuspendList = [
      initialList[0],
      { ...initialList[1], accountStatus: 'SUSPENDED' },
      afterProvisionList[2]
    ];

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      // 1) Initial GET /api/v1/admin/users
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ items: initialList, total: 2 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      )
      // 2) POST /api/v1/admin/coaches
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            coachUserId: 3,
            accountStatus: 'INVITED',
            invitationExpiresAt: '2026-12-29T10:00:00Z',
            oneTimeActivationToken: 'one-time-secret-token-xyz'
          }),
          { status: 201, headers: { 'Content-Type': 'application/json' } }
        )
      )
      // 3) Reload GET /api/v1/admin/users after provision
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ items: afterProvisionList, total: 3 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      )
      // 4) PATCH /api/v1/admin/users/2/status
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ...initialList[1], accountStatus: 'SUSPENDED' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      )
      // 5) Reload GET /api/v1/admin/users after suspend
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ items: afterSuspendList, total: 3 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        })
      );

    render(
      <MemoryRouter initialEntries={['/admin/users']}>
        <AuthProvider skipInitialRestore initialUser={adminUser} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Trần Quốc Bảo')).toBeInTheDocument();
    });

    // Admin's own suspend button MUST be disabled
    const rows = screen.getAllByRole('row');
    const adminRow = rows.find((r) => r.textContent?.includes('admin@caloviet.vn'))!;
    expect(within(adminRow).getByRole('button', { name: /Tạm khóa/i })).toBeDisabled();

    // Open Provision Coach modal and submit
    fireEvent.click(screen.getByRole('button', { name: /\+ Cấp tài khoản Huấn luyện viên/i }));
    const dialog = screen.getByRole('dialog');
    fireEvent.change(within(dialog).getByLabelText(/Email Huấn luyện viên/i), {
      target: { value: 'coach.new@caloviet.vn' }
    });
    fireEvent.change(within(dialog).getByLabelText(/Tên hiển thị/i), {
      target: { value: 'HLV Lan Phương' }
    });
    fireEvent.change(within(dialog).getByLabelText(/Phân loại chuyên môn/i), {
      target: { value: 'NUTRITION_PROFESSIONAL' }
    });
    fireEvent.click(within(dialog).getByRole('button', { name: /Tạo lời mời kích hoạt/i }));

    await waitFor(() => {
      expect(within(dialog).getByText(/Chỉ hiển thị duy nhất một lần/i)).toBeInTheDocument();
    });
    const tokenDisplay = within(dialog).getByLabelText(/^Mã kích hoạt$/i) as HTMLInputElement;
    expect(tokenDisplay.value).toBe('one-time-secret-token-xyz');

    fireEvent.click(within(dialog).getByRole('button', { name: /Tôi đã lưu mã kích hoạt/i }));

    await waitFor(() => {
      expect(screen.getByText('HLV Lan Phương')).toBeInTheDocument();
    });

    // Suspend member1@caloviet.vn
    const memberRow = screen
      .getAllByRole('row')
      .find((r) => r.textContent?.includes('member1@caloviet.vn'))!;
    fireEvent.click(within(memberRow).getByRole('button', { name: /Tạm khóa/i }));

    const confirmDialog = screen.getByRole('dialog');
    expect(within(confirmDialog).getByText(/Thu hồi phiên đăng nhập ngay lập tức/i)).toBeInTheDocument();
    fireEvent.click(within(confirmDialog).getByRole('button', { name: /Xác nhận tạm khóa/i }));

    await waitFor(() => {
      expect(screen.getByText(/Đã tạm khóa tài khoản member1@caloviet\.vn/i)).toBeInTheDocument();
    });

    const patchCall = fetchSpy.mock.calls.find(([url, init]) =>
      String(url).includes('/api/v1/admin/users/2/status') && init?.method === 'PATCH'
    );
    expect(patchCall).toBeDefined();
    expect(JSON.parse(String(patchCall?.[1]?.body))).toMatchObject({ status: 'SUSPENDED' });
  });

  it('automatically clears session and shows honest Vietnamese notice when API returns 403 ACCOUNT_SUSPENDED', async () => {
    const adminUser = makeUser({
      id: 1,
      email: 'admin@caloviet.vn',
      displayName: 'Admin Chính',
      role: 'ADMIN'
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: 403,
          errorCode: 'ACCOUNT_SUSPENDED',
          requestId: 'req-susp-1',
          messageVi: 'Tài khoản của bạn đã bị tạm khóa.'
        }),
        { status: 403, headers: { 'Content-Type': 'application/problem+json' } }
      )
    );

    render(
      <MemoryRouter initialEntries={['/admin/users']}>
        <AuthProvider skipInitialRestore initialUser={adminUser} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Chào mừng trở lại CaloViet/i })).toBeInTheDocument();
    });
    expect(screen.getByText(/Tài khoản của bạn đã bị tạm khóa/i)).toBeInTheDocument();
  });

  it('revokes existing Coach session immediately when /api/v1/auth/me returns 401 UNAUTHORIZED', async () => {
    const coachUser = makeUser({
      id: 25,
      email: 'coach.revoked@caloviet.vn',
      displayName: 'HLV Tạm Khóa',
      role: 'COACH'
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: 401,
          errorCode: 'UNAUTHORIZED',
          requestId: 'req-coach-rev-1',
          messageVi: 'Phiên đăng nhập không hợp lệ.'
        }),
        { status: 401, headers: { 'Content-Type': 'application/problem+json' } }
      )
    );

    render(
      <MemoryRouter initialEntries={['/coach']}>
        <AuthProvider skipInitialRestore initialUser={coachUser} initialAccessToken="jwt-coach-revoked">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Chào mừng trở lại CaloViet/i })).toBeInTheDocument();
    });
    expect(screen.getByText(/Phiên đăng nhập không hợp lệ/i)).toBeInTheDocument();
  });

  it('renders shared fixed desktop sidebar across Admin, Coach, Client and supports accessible mobile drawer Escape/close', async () => {
    const coachUser = makeUser({
      id: 41,
      email: 'coach.shell@caloviet.vn',
      displayName: 'HLV Bento Space',
      role: 'COACH'
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify(coachUser), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );

    const { container } = render(
      <MemoryRouter initialEntries={['/coach']}>
        <AuthProvider skipInitialRestore initialUser={coachUser} initialAccessToken="jwt-coach-shell">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('fixed-desktop-sidebar')).toBeInTheDocument();
    });
    expect(screen.getByTestId('fixed-desktop-sidebar').className).toContain('lg:fixed');
    expect(container.querySelectorAll('canvas').length).toBe(0);

    // Open mobile navigation drawer -> focus moves to close button -> Escape closes & restores focus to trigger
    const menuTrigger = screen.getByRole('button', { name: /Mở thanh điều hướng/i });
    expect(menuTrigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menuTrigger);

    const drawer = screen.getByRole('dialog', { name: /Thanh điều hướng ứng dụng/i });
    expect(drawer).toBeInTheDocument();
    expect(menuTrigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Thanh điều hướng ứng dụng/i })).not.toBeInTheDocument();
    });
    expect(menuTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.activeElement).toBe(menuTrigger);
  });

  it('applies coherent PublicShell, AuthShell, and NotFoundPage across all public and auth routes with zero operational canvas', () => {
    // 1. Auth login & activate-invite share AuthShell with zero canvas
    for (const route of ['/auth?mode=login', '/auth?mode=register', '/activate-invite']) {
      const view = render(
        <MemoryRouter initialEntries={[route]}>
          <AuthProvider skipInitialRestore>
            <AppRoutes />
          </AuthProvider>
        </MemoryRouter>
      );
      expect(screen.getByTestId('auth-shell')).toBeInTheDocument();
      expect(view.container.querySelectorAll('canvas').length).toBe(0);
      expect(view.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
      view.unmount();
    }

    // 2. Unknown route renders NotFoundPage inside PublicShell with zero canvas
    const notFoundView = render(
      <MemoryRouter initialEntries={['/khong-ton-tai-404']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByTestId('public-shell')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /không tồn tại trên CaloViet/i })).toBeInTheDocument();
    expect(notFoundView.container.querySelectorAll('canvas').length).toBe(0);
    expect(notFoundView.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
    notFoundView.unmount();
  });

  it('UX-01 & UX-02: synchronizes auth mode with URL and clears stale login-required notice when switching to register', async () => {
    function LocationProbe() {
      const loc = useLocation();
      return <span data-testid="loc-probe">{`${loc.pathname}${loc.search}`}</span>;
    }

    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/auth',
            search: '?mode=login',
            state: { notice: 'Vui lòng đăng nhập để truy cập khu vực làm việc của bạn.' }
          }
        ]}
      >
        <AuthProvider skipInitialRestore>
          <LocationProbe />
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByTestId('loc-probe')).toHaveTextContent('/auth?mode=login');
    expect(screen.getByRole('status')).toHaveTextContent(/Vui lòng đăng nhập để truy cập/i);

    fireEvent.click(screen.getByRole('tab', { name: /Đăng ký \(18\+\)/i }));

    await waitFor(() => {
      expect(screen.getByTestId('loc-probe')).toHaveTextContent('/auth?mode=register');
    });
    expect(screen.getByRole('heading', { name: /Tạo tài khoản CaloViet/i })).toBeInTheDocument();
    expect(screen.queryByText(/Vui lòng đăng nhập để truy cập/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Đăng nhập/i }));
    await waitFor(() => {
      expect(screen.getByTestId('loc-probe')).toHaveTextContent('/auth?mode=login');
    });
    expect(screen.queryByText(/Vui lòng đăng nhập để truy cập/i)).not.toBeInTheDocument();
  });

  it('UX-03: isolates login credentials from registration state and preserves distinct autocomplete semantics', async () => {
    render(
      <MemoryRouter initialEntries={['/auth?mode=login']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    const loginEmail = screen.getByLabelText(/Email/i) as HTMLInputElement;
    const loginPassword = screen.getByLabelText(/Mật khẩu/i) as HTMLInputElement;
    expect(loginPassword).toHaveAttribute('autocomplete', 'current-password');

    fireEvent.change(loginEmail, { target: { value: 'admin-synth@example.vn' } });
    fireEvent.change(loginPassword, { target: { value: 'AdminSynthPass123!' } });

    fireEvent.click(screen.getByRole('tab', { name: /Đăng ký \(18\+\)/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Tạo tài khoản CaloViet/i })).toBeInTheDocument();
    });

    const registerEmail = screen.getByLabelText(/Email/i) as HTMLInputElement;
    const registerPassword = screen.getByLabelText(/Mật khẩu/i) as HTMLInputElement;
    expect(registerEmail.value).toBe('');
    expect(registerPassword.value).toBe('');
    expect(registerPassword).toHaveAttribute('autocomplete', 'new-password');
  });

  it('UX-04 & UX-06: toggles password visibility cleanly without submitting and exposes only one Coach activation link', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const authView = render(
      <MemoryRouter initialEntries={['/auth?mode=login']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    const pwInput = screen.getByLabelText(/Mật khẩu/i) as HTMLInputElement;
    expect(pwInput.type).toBe('password');

    const toggleBtn = screen.getByRole('button', { name: /Hiện ký tự đã nhập/i });
    expect(toggleBtn).toHaveAttribute('type', 'button');
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(toggleBtn);
    expect(pwInput.type).toBe('text');
    expect(screen.getByRole('button', { name: /Ẩn ký tự đã nhập/i })).toHaveAttribute('aria-pressed', 'true');
    expect(fetchSpy).not.toHaveBeenCalled();

    // UX-06: Exactly one /activate-invite link (no duplicate footer link)
    const inviteLinks = authView.container.querySelectorAll('a[href="/activate-invite"]');
    expect(inviteLinks.length).toBe(1);
    authView.unmount();

    // Also verify Activate Invite has accessible show/hide toggles on both password fields
    render(
      <MemoryRouter initialEntries={['/activate-invite']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );
    const inviteToggles = screen.getAllByRole('button', { name: /Hiện ký tự đã nhập/i });
    expect(inviteToggles).toHaveLength(2);
    fireEvent.click(inviteToggles[0]);
    expect((screen.getByLabelText(/^Mật khẩu mới$/i) as HTMLInputElement).type).toBe('text');
  });

  it('traps keyboard Tab / Shift+Tab focus within the open mobile navigation drawer', async () => {
    const clientUser = makeUser({ id: 9, email: 'drawer@example.vn', role: 'CLIENT' });
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ status: 'UP', service: 'healthmate-api', aiMode: 'MOCK_ONLY', f09Status: 'LOCKED' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-drawer">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Máy chủ dịch vụ sẵn sàng/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Mở thanh điều hướng/i }));
    const drawer = screen.getByRole('dialog', { name: /Thanh điều hướng ứng dụng/i });
    const closeBtn = within(drawer).getByRole('button', { name: /Đóng thanh điều hướng/i });
    const focusables = drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    const lastFocusable = focusables[focusables.length - 1];

    expect(document.activeElement).toBe(closeBtn);
    // Shift+Tab from first element wraps to last
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lastFocusable);

    // Tab from last element wraps back to first
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(closeBtn);
  });

  it('HM-UFT-01-BUG-001: preserves input focus while typing in Admin Coach Provisioning and Suspend modals, traps Tab, and restores focus on Escape', async () => {
    const adminUser = makeUser({ id: 100, email: 'admin@caloviet.local', displayName: 'System Admin', role: 'ADMIN' });
    const targetClient = {
      id: 201,
      email: 'client.focus@synthetic.test',
      displayName: 'Nguyễn Focus',
      role: 'CLIENT',
      accountStatus: 'ACTIVE',
      createdAt: '2026-12-29T05:00:00Z'
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          items: [
            { id: 100, email: 'admin@caloviet.local', displayName: 'System Admin', role: 'ADMIN', accountStatus: 'ACTIVE', createdAt: '2026-12-28T00:00:00Z' },
            targetClient
          ],
          page: 0,
          size: 20,
          totalElements: 2,
          totalPages: 1
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <MemoryRouter initialEntries={['/admin/users']}>
        <AuthProvider skipInitialRestore initialUser={adminUser} initialAccessToken="jwt-admin-focus">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('client.focus@synthetic.test')).toBeInTheDocument();
    });

    // 1. Open Coach Provisioning Modal from trigger button
    const openBtn = screen.getByRole('button', { name: /\+ Cấp tài khoản Huấn luyện viên/i });
    openBtn.focus();
    fireEvent.click(openBtn);

    const dialog = screen.getByRole('dialog', { name: /Cấp tài khoản Huấn luyện viên mới/i });
    const closeBtn = within(dialog).getByRole('button', { name: /Đóng hộp thoại/i });
    expect(document.activeElement).toBe(closeBtn);

    // 2. Focus email input and type character-by-character -> activeElement MUST stay on input (never jump to closeBtn)
    const emailInput = within(dialog).getByLabelText(/Email Huấn luyện viên/i) as HTMLInputElement;
    emailInput.focus();
    expect(document.activeElement).toBe(emailInput);

    let typedEmail = '';
    for (const ch of 'coach@test.vn') {
      typedEmail += ch;
      fireEvent.change(emailInput, { target: { value: typedEmail } });
      expect(document.activeElement).toBe(emailInput);
    }
    expect(emailInput.value).toBe('coach@test.vn');

    // 3. Focus Vietnamese display name & multiline bio -> focus stays stable on every state update
    const nameInput = within(dialog).getByLabelText(/Tên hiển thị/i) as HTMLInputElement;
    nameInput.focus();
    fireEvent.change(nameInput, { target: { value: 'HLV Trần' } });
    expect(document.activeElement).toBe(nameInput);
    fireEvent.change(nameInput, { target: { value: 'HLV Trần Minh Quang' } });
    expect(document.activeElement).toBe(nameInput);

    const bioInput = within(dialog).getByLabelText(/Giới thiệu ngắn/i) as HTMLTextAreaElement;
    bioInput.focus();
    fireEvent.change(bioInput, { target: { value: 'Dòng 1\nDòng 2 chuyên môn dinh dưỡng' } });
    expect(document.activeElement).toBe(bioInput);

    // 4. Focus trap: Shift+Tab on first focusable wraps to last, Tab on last wraps to first
    const modalFocusables = dialog.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
    );
    const firstModalEl = modalFocusables[0];
    const lastModalEl = modalFocusables[modalFocusables.length - 1];
    firstModalEl.focus();
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lastModalEl);
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(firstModalEl);

    // 5. Escape closes modal and restores focus to trigger button
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Cấp tài khoản Huấn luyện viên mới/i })).not.toBeInTheDocument();
    });
    expect(document.activeElement).toBe(openBtn);

    // 6. Verify second ModalDialog consumer (Suspend Account modal) also keeps focus while typing reason
    const suspendBtn = screen.getByTitle(/Tạm khóa tài khoản client\.focus@synthetic\.test/i);
    suspendBtn.focus();
    fireEvent.click(suspendBtn);
    const suspendDialog = screen.getByRole('dialog', { name: /Xác nhận tạm khóa tài khoản/i });
    const reasonInput = within(suspendDialog).getByLabelText(/Ghi chú lý do/i) as HTMLInputElement;
    reasonInput.focus();
    for (const val of ['K', 'Ki', 'Kiểm tra vận hành']) {
      fireEvent.change(reasonInput, { target: { value: val } });
      expect(document.activeElement).toBe(reasonInput);
    }
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Xác nhận tạm khóa tài khoản/i })).not.toBeInTheDocument();
    });
    expect(document.activeElement).toBe(suspendBtn);
  });
});
