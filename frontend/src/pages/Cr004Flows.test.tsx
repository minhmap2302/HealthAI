import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { type UserSummary } from '../api/authClient';
import { AuthProvider } from '../auth/AuthContext';

function makeUser(overrides: Partial<UserSummary>): UserSummary {
  return {
    id: 1,
    email: 'user@example.test',
    displayName: 'Nguyễn Minh Anh',
    role: 'CLIENT',
    accountStatus: 'ACTIVE',
    ageConfirmed18Plus: true,
    clientBusinessState: 'CLIENT_INDEPENDENT',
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

function jsonRes(body: unknown, status = 200): Response {
  return new Response(status === 204 ? null : JSON.stringify(body), {
    status,
    headers: status === 204 ? {} : { 'Content-Type': status >= 400 ? 'application/problem+json' : 'application/json' }
  });
}

describe('HM-CR-004-FE Self-Service Registration, Admin Review, Coach Referrals & Notifications', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('P1: switches registration choice to Coach application, reuses CaloVietDatePicker, and submits PENDING_REVIEW without granting Coach role', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      if (String(input).includes('/api/v1/coach-applications') && init?.method === 'POST') {
        return jsonRes(
          {
            id: 501,
            userId: 88,
            applicantEmail: 'coach.apply@example.test',
            applicantDisplayName: 'HLV Trần Minh Quân',
            applicantAccountStatus: 'ACTIVE',
            status: 'PENDING_REVIEW',
            professionalCategory: 'NUTRITION_PROFESSIONAL',
            qualificationsSummary: 'Chứng chỉ dinh dưỡng thể thao quốc tế 5 năm kinh nghiệm',
            nonMedicalScopeAcknowledged: true,
            submittedAt: '2026-12-30T08:00:00Z'
          },
          201
        );
      }
      return jsonRes({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/register']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('radio', { name: /Đăng ký người dùng/i })).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(screen.getByRole('radio', { name: /Đăng ký làm huấn luyện viên/i }));

    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'coach.apply@example.test' } });
    fireEvent.change(screen.getByLabelText(/^Mật khẩu$/i), { target: { value: 'StrongCoach123!' } });
    fireEvent.change(screen.getByLabelText(/Tên hiển thị/i), { target: { value: 'HLV Trần Minh Quân' } });
    fireEvent.change(screen.getByPlaceholderText('DD/MM/YYYY'), { target: { value: '15/06/1992' } });
    fireEvent.change(screen.getByLabelText(/Phân loại chuyên môn/i), { target: { value: 'NUTRITION_PROFESSIONAL' } });
    fireEvent.change(screen.getByLabelText(/Kinh nghiệm & chứng chỉ chuyên môn/i), {
      target: { value: 'Chứng chỉ dinh dưỡng thể thao quốc tế 5 năm kinh nghiệm' }
    });
    const checkboxes = screen.getAllByRole('checkbox');
    checkboxes.forEach((cb) => fireEvent.click(cb));

    fireEvent.click(screen.getByRole('button', { name: /Gửi đơn đăng ký Huấn luyện viên/i }));

    await waitFor(() => {
      expect(screen.getByText(/Đã tiếp nhận đơn đăng ký Huấn luyện viên/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Vai trò hiện tại: Khách hàng/i)).toBeInTheDocument();
    const sent = JSON.parse(String(fetchSpy.mock.calls[0][1]?.body));
    expect(sent.birthDate).toBe('1992-06-15');
  });

  it('P1: validates ?ref=<token> preview and handles 410 REFERRAL_INVALID_OR_EXPIRED without silent fallback', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('/api/v1/referrals/validate')) {
        return jsonRes(
          {
            status: 410,
            errorCode: 'REFERRAL_INVALID_OR_EXPIRED',
            requestId: 'req-ref-410',
            messageVi: 'Mã giới thiệu không hợp lệ, đã hết hạn hoặc đã được sử dụng.'
          },
          410
        );
      }
      return jsonRes({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/register?ref=invalid-expired-token-123456']}>
        <AuthProvider skipInitialRestore>
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Mã giới thiệu không thể sử dụng/i)).toBeInTheDocument();
    });
    // Token stays in field until user explicitly clicks escape button
    const refInput = screen.getByLabelText(/Mã giới thiệu Huấn luyện viên/i) as HTMLInputElement;
    expect(refInput.value).toBe('invalid-expired-token-123456');

    fireEvent.click(screen.getByRole('button', { name: /Tiếp tục đăng ký Độc lập/i }));
    expect(refInput.value).toBe('');
  });

  it('P2: displays REJECTED reason + 24h cooldown countdown and handles existing Client referral redeem into PROPOSED without consent', async () => {
    const clientUser = makeUser({ id: 40, email: 'applicant@example.test', role: 'CLIENT' });
    const cooldownFuture = new Date(Date.now() + 5 * 3600 * 1000).toISOString();
    let redeemed = false;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      if (url.includes('/api/v1/notifications')) {
        return jsonRes({ items: [], page: 0, size: 1, totalElements: 0, totalPages: 0, unreadCount: 0 });
      }
      if (url.includes('/api/v1/coach-applications/me')) {
        return jsonRes({
          hasApplication: true,
          canSubmitNewApplication: false,
          nextEligibleAt: cooldownFuture,
          latestApplication: {
            id: 601,
            userId: 40,
            applicantEmail: 'applicant@example.test',
            applicantDisplayName: 'Nguyễn Minh Anh',
            applicantAccountStatus: 'ACTIVE',
            status: 'REJECTED',
            professionalCategory: 'FITNESS_COACH',
            qualificationsSummary: 'Kinh nghiệm 2 năm PT',
            nonMedicalScopeAcknowledged: true,
            submittedAt: '2026-12-29T08:00:00Z',
            reviewedAt: '2026-12-30T06:00:00Z',
            rejectionReason: 'Cần bổ sung chi tiết chứng chỉ huấn luyện hợp lệ.'
          }
        });
      }
      if (url.includes('/api/v1/referrals/redeem') && method === 'POST') {
        redeemed = true;
        return jsonRes(
          {
            assignmentId: 701,
            assignmentStatus: 'PROPOSED',
            assignmentSource: 'COACH_REFERRAL',
            coachDisplayName: 'HLV Minh Khôi',
            coachCategory: 'PERSONAL_TRAINER',
            dataSharingConsentGranted: false,
            messageVi: 'Đã áp dụng mã giới thiệu và tạo đề xuất kết nối mới.'
          },
          201
        );
      }
      if (url.includes('/api/v1/assignments/me')) {
        return jsonRes({
          clientBusinessState: 'CLIENT_INDEPENDENT',
          activeAssignment: null,
          pendingAssignments: redeemed
            ? [
                {
                  id: 701,
                  coachId: 10,
                  coachDisplayName: 'HLV Minh Khôi',
                  coachEmail: 'coach@example.test',
                  clientId: 40,
                  assignedByAdminId: 0,
                  status: 'PROPOSED',
                  proposedAt: '2026-12-30T08:05:00Z',
                  dataSharingConsentGranted: false
                }
              ]
            : [],
          historicalAssignments: []
        });
      }
      if (url.includes('/api/v1/privacy/consents')) {
        return jsonRes({ items: [] });
      }
      return jsonRes({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-client">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Cần bổ sung chi tiết chứng chỉ huấn luyện hợp lệ/i)).toBeInTheDocument();
    });
    expect(screen.getByTestId('reapply-cooldown').textContent).toMatch(/0[45] giờ/);

    // Existing Client redeems referral token -> creates PROPOSED assignment
    fireEvent.change(screen.getByLabelText(/^Mã giới thiệu$/i), {
      target: { value: 'valid-referral-token-abcdef123456' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Áp dụng mã giới thiệu/i }));

    await waitFor(() => {
      expect(screen.getByText('HLV Minh Khôi')).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /Chấp nhận phân công/i })).toBeInTheDocument();
  });

  it('P3: Admin review queue renders STT, handles 409 ACTIVE assignment blocking on approve, preserves BUG-001 focus when typing rejection reason, and rejects cleanly', async () => {
    const adminUser = makeUser({ id: 1, email: 'admin@example.test', displayName: 'Admin', role: 'ADMIN' });
    let appStatus: 'PENDING_REVIEW' | 'REJECTED' = 'PENDING_REVIEW';

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      if (url.includes('/api/v1/notifications')) {
        return jsonRes({ items: [], page: 0, size: 1, totalElements: 0, totalPages: 0, unreadCount: 1 });
      }
      if (url.includes('/api/v1/admin/coach-applications/801/approve') && method === 'POST') {
        return jsonRes(
          {
            status: 409,
            errorCode: 'CLIENT_HAS_ACTIVE_COACH_ASSIGNMENT',
            requestId: 'req-409-app',
            messageVi: 'Ứng viên hiện đang có phân công Huấn luyện viên hoạt động. Vui lòng kết thúc trước khi phê duyệt.'
          },
          409
        );
      }
      if (url.includes('/api/v1/admin/coach-applications/801/reject') && method === 'POST') {
        appStatus = 'REJECTED';
        return jsonRes({
          id: 801,
          userId: 40,
          applicantEmail: 'cand@example.test',
          applicantDisplayName: 'Ứng viên A',
          applicantAccountStatus: 'ACTIVE',
          status: 'REJECTED',
          professionalCategory: 'PERSONAL_TRAINER',
          qualificationsSummary: 'Kinh nghiệm 3 năm',
          nonMedicalScopeAcknowledged: true,
          submittedAt: '2026-12-30T07:00:00Z',
          rejectionReason: 'Chưa đủ thông tin chuyên môn'
        });
      }
      if (url.includes('/api/v1/admin/coach-applications/801') && method === 'GET') {
        return jsonRes({
          id: 801,
          userId: 40,
          applicantEmail: 'cand@example.test',
          applicantDisplayName: 'Ứng viên A',
          applicantAccountStatus: 'ACTIVE',
          status: appStatus,
          professionalCategory: 'PERSONAL_TRAINER',
          qualificationsSummary: 'Kinh nghiệm 3 năm',
          nonMedicalScopeAcknowledged: true,
          submittedAt: '2026-12-30T07:00:00Z'
        });
      }
      if (url.includes('/api/v1/admin/coach-applications') && method === 'GET') {
        return jsonRes({
          items: [
            {
              id: 801,
              userId: 40,
              applicantEmail: 'cand@example.test',
              applicantDisplayName: 'Ứng viên A',
              applicantAccountStatus: 'ACTIVE',
              status: appStatus,
              professionalCategory: 'PERSONAL_TRAINER',
              qualificationsSummary: 'Kinh nghiệm 3 năm',
              nonMedicalScopeAcknowledged: true,
              submittedAt: '2026-12-30T07:00:00Z'
            }
          ],
          page: 0,
          size: 20,
          totalElements: 1,
          totalPages: 1
        });
      }
      return jsonRes({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/admin/coach-applications']}>
        <AuthProvider skipInitialRestore initialUser={adminUser} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Ứng viên A')).toBeInTheDocument();
    });
    expect(screen.getByRole('columnheader', { name: 'STT' })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByTestId('notification-unread-badge')).toHaveTextContent('1');
    });

    fireEvent.click(screen.getByRole('button', { name: /^Xét duyệt$/i }));
    const dialog = screen.getByRole('dialog');

    // Approve blocked by 409 ACTIVE assignment
    fireEvent.click(within(dialog).getByRole('button', { name: /Phê duyệt nâng quyền Coach/i }));
    await waitFor(() => {
      expect(within(dialog).getByRole('alert')).toHaveTextContent(/đang có phân công Huấn luyện viên hoạt động/i);
    });

    // BUG-001 focus stability while typing rejection reason
    const reasonBox = within(dialog).getByLabelText(/Lý do từ chối/i);
    reasonBox.focus();
    fireEvent.change(reasonBox, { target: { value: 'Chưa đủ thông tin chuyên môn' } });
    expect(document.activeElement).toBe(reasonBox);

    fireEvent.click(within(dialog).getByRole('button', { name: /Từ chối đơn/i }));
    await waitFor(() => {
      expect(screen.getByText(/Đã từ chối đơn của Ứng viên A/i)).toBeInTheDocument();
    });
  });

  it('P4 & P5: Coach generates one-time referral with live countdown, revokes via confirmation modal, and views/marks in-app notifications read', async () => {
    const coachUser = makeUser({ id: 10, email: 'coach@example.test', displayName: 'HLV Minh Khôi', role: 'COACH' });
    const futureExp = new Date(Date.now() + 72 * 3600 * 1000).toISOString();
    let referralList: Array<Record<string, unknown>> = [];
    let unread = 1;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      if (url.includes('/api/v1/auth/me')) return jsonRes(coachUser);
      if (url.includes('/api/v1/coach/clients')) return jsonRes({ items: [], total: 0 });
      if (url.includes('/api/v1/coach/referrals') && method === 'POST' && !url.includes('/revoke')) {
        referralList = [
          {
            id: 901,
            status: 'ACTIVE',
            codeHint: '...9xK2',
            note: 'Học viên mới',
            expiresAt: futureExp,
            createdAt: '2026-12-30T08:00:00Z'
          }
        ];
        return jsonRes(
          {
            id: 901,
            status: 'ACTIVE',
            codeHint: '...9xK2',
            note: 'Học viên mới',
            expiresAt: futureExp,
            createdAt: '2026-12-30T08:00:00Z',
            referralToken: 'one-time-synth-ref-token-9xK2',
            referralPath: '/register?ref=one-time-synth-ref-token-9xK2'
          },
          201
        );
      }
      if (url.includes('/api/v1/coach/referrals/901/revoke') && method === 'POST') {
        referralList = [{ ...referralList[0], status: 'REVOKED' }];
        return jsonRes(referralList[0]);
      }
      if (url.includes('/api/v1/coach/referrals') && method === 'GET') {
        return jsonRes({
          items: referralList,
          page: 0,
          size: 20,
          totalElements: referralList.length,
          totalPages: referralList.length > 0 ? 1 : 0,
          activeCount: referralList.filter((r) => r.status === 'ACTIVE').length,
          maxActiveAllowed: 20
        });
      }
      if (url.includes('/api/v1/notifications/read-all') && method === 'POST') {
        unread = 0;
        return jsonRes(null, 204);
      }
      if (url.includes('/api/v1/notifications') && method === 'GET') {
        return jsonRes({
          items: [
            {
              id: 51,
              eventType: 'COACH_APPLICATION_APPROVED',
              titleVi: 'Đơn Huấn luyện viên đã được phê duyệt',
              bodyVi: 'Chào mừng bạn đến với Không gian Huấn luyện viên CaloViet.',
              isRead: unread === 0,
              createdAt: '2026-12-30T07:50:00Z'
            }
          ],
          page: 0,
          size: 20,
          totalElements: 1,
          totalPages: 1,
          unreadCount: unread
        });
      }
      return jsonRes({}, 404);
    });

    const coachView = render(
      <MemoryRouter initialEntries={['/coach']}>
        <AuthProvider skipInitialRestore initialUser={coachUser} initialAccessToken="jwt-coach">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /\+ Tạo mã giới thiệu/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /\+ Tạo mã giới thiệu/i }));
    const createDialog = screen.getByRole('dialog');
    fireEvent.click(within(createDialog).getByRole('button', { name: /^Tạo mã giới thiệu$/i }));

    await waitFor(() => {
      expect(within(createDialog).getByTestId('referral-countdown')).toBeInTheDocument();
    });
    expect(within(createDialog).getByTestId('referral-countdown').textContent).toMatch(/7[12] giờ/);
    fireEvent.click(within(createDialog).getByRole('button', { name: /Tôi đã lưu mã giới thiệu/i }));

    await waitFor(() => {
      expect(screen.getByText('...9xK2')).toBeInTheDocument();
    });
    // Raw token must NOT appear in history table
    expect(screen.queryByText('one-time-synth-ref-token-9xK2')).not.toBeInTheDocument();

    // Revoke referral via modal
    fireEvent.click(screen.getByRole('button', { name: /^Thu hồi$/i }));
    const revokeDialog = screen.getByRole('dialog', { name: /Xác nhận thu hồi mã giới thiệu/i });
    fireEvent.click(within(revokeDialog).getByRole('button', { name: /Xác nhận thu hồi/i }));

    await waitFor(() => {
      expect(screen.getByText(/Đã thu hồi mã giới thiệu/i)).toBeInTheDocument();
    });
    coachView.unmount();

    // P5 Notifications page
    render(
      <MemoryRouter initialEntries={['/notifications']}>
        <AuthProvider skipInitialRestore initialUser={coachUser} initialAccessToken="jwt-coach">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Đơn Huấn luyện viên đã được phê duyệt/i)).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /Đánh dấu tất cả đã đọc/i }));
    await waitFor(() => {
      expect(screen.getByText(/Đã đánh dấu tất cả thông báo là đã đọc/i)).toBeInTheDocument();
    });
  });

  it('INT-CR4-01 & INT-CR4-02: ignores stale in-flight application status and notification responses after logout', async () => {
    const staleClientUser = makeUser({ id: 30, email: 'client.cr4@example.test', role: 'CLIENT' });
    let resolveAppStatus!: (value: Response) => void;
    const pendingAppStatus = new Promise<Response>((resolve) => {
      resolveAppStatus = resolve;
    });

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (url.includes('/api/v1/coach-applications/me')) {
        return pendingAppStatus;
      }
      if (url.includes('/api/v1/auth/logout')) {
        return jsonRes(null, 204);
      }
      if (url.includes('/api/v1/assignments/me')) {
        return jsonRes({
          clientBusinessState: 'CLIENT_INDEPENDENT',
          activeAssignment: null,
          pendingProposal: null
        });
      }
      return jsonRes({ items: [], page: 0, size: 20, totalElements: 0, totalPages: 0, unreadCount: 0 });
    });

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <AuthProvider skipInitialRestore initialUser={staleClientUser} initialAccessToken="jwt-client-stale">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    // Wait for /profile to render while /coach-applications/me is still in-flight
    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /Đăng xuất/i }).length).toBeGreaterThan(0);
    });

    // Logout before in-flight promise resolves
    fireEvent.click(screen.getAllByRole('button', { name: /Đăng xuất/i })[0]);
    await waitFor(() => {
      expect(screen.queryAllByRole('button', { name: /Đăng xuất/i })).toHaveLength(0);
    });

    // Now resolve the stale in-flight response — UI must NOT repopulate applicant status or unread badge
    resolveAppStatus(
      jsonRes({
        hasApplication: true,
        canSubmitNewApplication: false,
        latestApplication: {
          id: 777,
          userId: 30,
          applicantEmail: 'client.cr4@example.test',
          applicantAccountStatus: 'ACTIVE',
          status: 'PENDING_REVIEW',
          professionalCategory: 'FITNESS_COACH',
          qualificationsSummary: 'Stale response must be ignored.',
          nonMedicalScopeAcknowledged: true,
          submittedAt: '2026-12-30T08:00:00Z'
        }
      })
    );

    await new Promise((r) => setTimeout(r, 30));
    expect(screen.queryByText(/Đang chờ xét duyệt/i)).not.toBeInTheDocument();
    expect(screen.queryByTestId('notification-unread-badge')).not.toBeInTheDocument();
  });
});
