import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { type AssignmentResponse } from '../api/assignmentClient';
import { type UserSummary } from '../api/authClient';
import { AuthProvider } from '../auth/AuthContext';

const FORBIDDEN_INTERNAL_CODES = /\b(F05|F09|MOCK_ONLY|LOCKED|HM-CR-003|UFT-01|UFT-02|HTTP_500)\b/i;

function makeUser(overrides: Partial<UserSummary>): UserSummary {
  return {
    id: 1,
    email: 'client@example.test',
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

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': status >= 400 ? 'application/problem+json' : 'application/json'
    }
  });
}

describe('HM-UFT-02-FE Coach Assignment, Consent & ReBAC Flows (FE-UFT02-01..10)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('FE-UFT02-01: Admin loads assignments, filters by status, selects eligible ACTIVE Coach/Client, proposes assignment without replaceActive, and preserves ModalDialog focus', async () => {
    const adminUser = makeUser({
      id: 1,
      email: 'admin@example.test',
      displayName: 'Admin Điều Phối',
      role: 'ADMIN'
    });

    const initialAssignment: AssignmentResponse = {
      id: 101,
      coachId: 10,
      coachDisplayName: 'HLV Minh Khôi',
      coachEmail: 'coach1@example.test',
      coachCategory: 'PERSONAL_TRAINER',
      clientId: 20,
      clientDisplayName: 'Trần Gia Bảo',
      clientEmail: 'client1@example.test',
      assignedByAdminId: 1,
      status: 'ACTIVE',
      proposedAt: '2026-12-29T08:00:00Z',
      activatedAt: '2026-12-29T09:00:00Z',
      dataSharingConsentGranted: true,
      consentRecordedAt: '2026-12-29T09:05:00Z',
      consentPolicyVersion: 'cr3-v1'
    };

    const proposedAssignment: AssignmentResponse = {
      id: 102,
      coachId: 11,
      coachDisplayName: 'HLV Lan Phương',
      coachEmail: 'coach2@example.test',
      coachCategory: 'NUTRITION_PROFESSIONAL',
      clientId: 21,
      clientDisplayName: 'Lê Thu Hà',
      clientEmail: 'client2@example.test',
      assignedByAdminId: 1,
      status: 'PROPOSED',
      proposedAt: '2026-12-30T06:00:00Z',
      activatedAt: null,
      dataSharingConsentGranted: false
    };

    let currentAssignments: AssignmentResponse[] = [initialAssignment];

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();

      if (url.includes('/api/v1/admin/assignments') && method === 'GET') {
        const filtered = url.includes('status=PROPOSED')
          ? currentAssignments.filter((a) => a.status === 'PROPOSED')
          : currentAssignments;
        return jsonResponse({
          items: filtered,
          page: 0,
          size: 20,
          totalElements: filtered.length,
          totalPages: filtered.length > 0 ? 1 : 0
        });
      }

      if (url.includes('/api/v1/admin/users') && url.includes('role=COACH')) {
        return jsonResponse({
          items: [
            {
              id: 11,
              email: 'coach2@example.test',
              displayName: 'HLV Lan Phương',
              role: 'COACH',
              accountStatus: 'ACTIVE',
              professionalCategory: 'NUTRITION_PROFESSIONAL'
            },
            {
              id: 12,
              email: 'coach.invited@example.test',
              displayName: 'HLV Chờ Kích Hoạt',
              role: 'COACH',
              accountStatus: 'INVITED',
              professionalCategory: 'FITNESS_COACH'
            }
          ],
          page: 0,
          size: 100,
          totalElements: 2,
          totalPages: 1
        });
      }

      if (url.includes('/api/v1/admin/users') && url.includes('role=CLIENT')) {
        return jsonResponse({
          items: [
            {
              id: 21,
              email: 'client2@example.test',
              displayName: 'Lê Thu Hà',
              role: 'CLIENT',
              accountStatus: 'ACTIVE'
            }
          ],
          page: 0,
          size: 100,
          totalElements: 1,
          totalPages: 1
        });
      }

      if (url.includes('/api/v1/admin/assignments') && method === 'POST') {
        currentAssignments = [proposedAssignment, ...currentAssignments];
        return jsonResponse(proposedAssignment, 201);
      }

      return jsonResponse({}, 404);
    });

    const { container } = render(
      <MemoryRouter initialEntries={['/admin/assignments']}>
        <AuthProvider skipInitialRestore initialUser={adminUser} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('HLV Minh Khôi')).toBeInTheDocument();
    });
    expect(screen.getByText('Trần Gia Bảo')).toBeInTheDocument();
    expect(container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);

    // Open Propose modal
    const proposeTrigger = screen.getByRole('button', { name: /\+ Đề xuất phân công mới/i });
    fireEvent.click(proposeTrigger);

    const dialog = screen.getByRole('dialog', { name: /Đề xuất phân công mới/i });
    await waitFor(() => {
      expect(within(dialog).getByLabelText(/Huấn luyện viên đủ điều kiện/i)).not.toBeDisabled();
    });

    // INVITED coach must not be selectable
    expect(within(dialog).queryByText(/HLV Chờ Kích Hoạt/i)).not.toBeInTheDocument();

    const coachSelect = within(dialog).getByLabelText(/Huấn luyện viên đủ điều kiện/i);
    const clientSelect = within(dialog).getByLabelText(/Khách hàng đủ điều kiện/i);

    coachSelect.focus();
    fireEvent.change(coachSelect, { target: { value: '11' } });
    // BUG-001 focus stability check inside ModalDialog
    expect(document.activeElement).toBe(coachSelect);

    clientSelect.focus();
    fireEvent.change(clientSelect, { target: { value: '21' } });
    expect(document.activeElement).toBe(clientSelect);

    fireEvent.click(within(dialog).getByRole('button', { name: /Gửi đề xuất phân công/i }));

    await waitFor(() => {
      expect(screen.getByText(/Đã gửi đề xuất phân công #102/i)).toBeInTheDocument();
    });
    expect(screen.getByText('Lê Thu Hà')).toBeInTheDocument();

    // Verify POST payload never sends replaceActive: true
    const postCall = fetchSpy.mock.calls.find(
      ([url, init]) => String(url).endsWith('/api/v1/admin/assignments') && init?.method === 'POST'
    );
    expect(postCall).toBeDefined();
    const sentBody = JSON.parse(String(postCall?.[1]?.body));
    expect(sentBody).toEqual({ coachId: 11, clientId: 21 });
    expect(sentBody.replaceActive).toBeUndefined();

    // Status filter test
    fireEvent.click(screen.getByRole('button', { name: /^Chờ xác nhận$/i }));
    await waitFor(() => {
      expect(screen.getByText('Lê Thu Hà')).toBeInTheDocument();
      expect(screen.queryByText('Trần Gia Bảo')).not.toBeInTheDocument();
    });
  });

  it('FE-UFT02-02: Admin sees clear Vietnamese conflict banner on 409 ACTIVE_COACH_ALREADY_EXISTS and prevents duplicate submission', async () => {
    const adminUser = makeUser({
      id: 1,
      email: 'admin@example.test',
      displayName: 'Admin Điều Phối',
      role: 'ADMIN'
    });

    let resolvePost!: (res: Response) => void;
    const postPromise = new Promise<Response>((resolve) => {
      resolvePost = resolve;
    });

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();

      if (url.includes('/api/v1/admin/assignments') && method === 'GET') {
        return jsonResponse({ items: [], page: 0, size: 20, totalElements: 0, totalPages: 0 });
      }
      if (url.includes('/api/v1/admin/users') && url.includes('role=COACH')) {
        return jsonResponse({
          items: [{ id: 11, email: 'coach2@example.test', displayName: 'HLV B', role: 'COACH', accountStatus: 'ACTIVE' }],
          page: 0,
          size: 100,
          totalElements: 1,
          totalPages: 1
        });
      }
      if (url.includes('/api/v1/admin/users') && url.includes('role=CLIENT')) {
        return jsonResponse({
          items: [{ id: 20, email: 'client1@example.test', displayName: 'Khách hàng A', role: 'CLIENT', accountStatus: 'ACTIVE' }],
          page: 0,
          size: 100,
          totalElements: 1,
          totalPages: 1
        });
      }
      if (url.includes('/api/v1/admin/assignments') && method === 'POST') {
        return postPromise;
      }
      return jsonResponse({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/admin/assignments']}>
        <AuthProvider skipInitialRestore initialUser={adminUser} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Chưa có phân công nào phù hợp/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getAllByRole('button', { name: /\+ Đề xuất phân công mới/i })[0]);
    const dialog = screen.getByRole('dialog');

    await waitFor(() => {
      expect(within(dialog).getByLabelText(/Huấn luyện viên đủ điều kiện/i)).not.toBeDisabled();
    });

    fireEvent.change(within(dialog).getByLabelText(/Huấn luyện viên đủ điều kiện/i), { target: { value: '11' } });
    fireEvent.change(within(dialog).getByLabelText(/Khách hàng đủ điều kiện/i), { target: { value: '20' } });

    const submitBtn = within(dialog).getByRole('button', { name: /Gửi đề xuất phân công/i });
    fireEvent.click(submitBtn);
    // Duplicate submission must be disabled while in-flight
    expect(within(dialog).getByRole('button', { name: /Đang gửi đề xuất/i })).toBeDisabled();

    resolvePost(
      jsonResponse(
        {
          status: 409,
          errorCode: 'ACTIVE_COACH_ALREADY_EXISTS',
          requestId: 'req-409-1',
          messageVi:
            'Khách hàng hiện đã có Huấn luyện viên đang đồng hành. Vui lòng kết thúc phân công hiện tại trước khi đề xuất phân công mới.'
        },
        409
      )
    );

    await waitFor(() => {
      expect(within(dialog).getByRole('alert')).toHaveTextContent(
        /vui lòng kết thúc phân công hiện tại trước khi đề xuất phân công mới/i
      );
    });

    // Ensure no auto-end call was ever made
    const endCalls = fetchSpy.mock.calls.filter(([url]) => String(url).includes('/end'));
    expect(endCalls).toHaveLength(0);
  });

  it('FE-UFT02-03: Admin ends assignment via confirmation modal, preserves input focus while typing reason (BUG-001), and updates list to ENDED', async () => {
    const adminUser = makeUser({
      id: 1,
      email: 'admin@example.test',
      displayName: 'Admin Điều Phối',
      role: 'ADMIN'
    });

    let assignment = {
      id: 105,
      coachId: 10,
      coachDisplayName: 'HLV Minh Khôi',
      coachEmail: 'coach1@example.test',
      clientId: 20,
      clientDisplayName: 'Trần Gia Bảo',
      clientEmail: 'client1@example.test',
      assignedByAdminId: 1,
      status: 'ACTIVE',
      proposedAt: '2026-12-29T08:00:00Z',
      activatedAt: '2026-12-29T09:00:00Z',
      endedAt: null as string | null,
      dataSharingConsentGranted: true
    };

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();

      if (url.includes('/api/v1/admin/assignments') && method === 'GET') {
        return jsonResponse({
          items: [assignment],
          page: 0,
          size: 20,
          totalElements: 1,
          totalPages: 1
        });
      }
      if (url.includes('/api/v1/admin/assignments/105/end') && method === 'POST') {
        assignment = {
          ...assignment,
          status: 'ENDED',
          endedAt: '2026-12-30T07:00:00Z',
          dataSharingConsentGranted: false
        };
        return jsonResponse(assignment, 200);
      }
      return jsonResponse({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/admin/assignments']}>
        <AuthProvider skipInitialRestore initialUser={adminUser} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Trần Gia Bảo')).toBeInTheDocument();
    });

    const endTrigger = screen.getByRole('button', { name: /Kết thúc phân công/i });
    fireEvent.click(endTrigger);

    const dialog = screen.getByRole('dialog', { name: /Xác nhận kết thúc phân công/i });
    const reasonInput = within(dialog).getByLabelText(/Lý do kết thúc/i) as HTMLInputElement;
    reasonInput.focus();
    fireEvent.change(reasonInput, { target: { value: 'Đổi lịch vận hành' } });
    // BUG-001 focus stability regression check
    expect(document.activeElement).toBe(reasonInput);
    expect(reasonInput.value).toBe('Đổi lịch vận hành');

    fireEvent.click(within(dialog).getByRole('button', { name: /Xác nhận kết thúc phân công/i }));

    await waitFor(() => {
      expect(screen.getByText(/Đã kết thúc phân công #105/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Đã đóng/i)).toBeInTheDocument();

    const endCall = fetchSpy.mock.calls.find(([url]) =>
      String(url).includes('/api/v1/admin/assignments/105/end')
    );
    expect(endCall).toBeDefined();
    expect(JSON.parse(String(endCall?.[1]?.body))).toEqual({ reason: 'Đổi lịch vận hành' });
  });

  it('FE-UFT02-04: Independent Client sees honest independent state on /profile and /dashboard with zero fabricated metrics', async () => {
    const clientUser = makeUser({
      id: 20,
      email: 'independent@example.test',
      displayName: 'Nguyễn Độc Lập',
      role: 'CLIENT',
      clientBusinessState: 'CLIENT_INDEPENDENT'
    });

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('/api/v1/assignments/me')) {
        return jsonResponse({
          clientBusinessState: 'CLIENT_INDEPENDENT',
          activeAssignment: null,
          pendingAssignments: [],
          historicalAssignments: []
        });
      }
      if (url.includes('/api/v1/privacy/consents')) {
        return jsonResponse({ items: [] });
      }
      if (url.includes('/api/v1/health')) {
        return jsonResponse({
          status: 'UP',
          service: 'healthmate-api',
          aiMode: 'MOCK_ONLY',
          f09Status: 'LOCKED',
          v1Scope: 'ADULT_18_PLUS_ONLY'
        });
      }
      return jsonResponse({}, 404);
    });

    const profileView = render(
      <MemoryRouter initialEntries={['/profile']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-client">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Bạn đang sử dụng CaloViet ở Chế độ Độc lập/i)).toBeInTheDocument();
    });
    expect(profileView.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
    profileView.unmount();

    const dashboardView = render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-client">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Quản lý kết nối & chia sẻ dữ liệu/i })).toHaveAttribute(
        'href',
        '/profile'
      );
    });
    expect(dashboardView.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);
    dashboardView.unmount();
  });

  it('FE-UFT02-05, 07, 08: Client accepts proposal (consent stays UNCHECKED), explicitly grants then revokes COACH_DATA_SHARING consent, and ends assignment back to Independent', async () => {
    let clientUser = makeUser({
      id: 25,
      email: 'client.flow@example.test',
      displayName: 'Phạm Hoàng Nam',
      role: 'CLIENT',
      clientBusinessState: 'CLIENT_INDEPENDENT'
    });

    let state = {
      clientBusinessState: 'CLIENT_INDEPENDENT' as 'CLIENT_INDEPENDENT' | 'CLIENT_ASSIGNED',
      activeAssignment: null as Record<string, unknown> | null,
      pendingAssignments: [
        {
          id: 201,
          coachId: 10,
          coachDisplayName: 'HLV Minh Khôi',
          coachEmail: 'coach1@example.test',
          coachCategory: 'PERSONAL_TRAINER',
          clientId: 25,
          assignedByAdminId: 1,
          status: 'PROPOSED',
          proposedAt: '2026-12-30T05:00:00Z',
          activatedAt: null,
          dataSharingConsentGranted: false
        }
      ],
      historicalAssignments: [] as Record<string, unknown>[]
    };

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();

      if (url.includes('/api/v1/assignments/me') && method === 'GET') {
        return jsonResponse(state);
      }
      if (url.includes('/api/v1/privacy/consents') && method === 'GET') {
        return jsonResponse({ items: [] });
      }
      if (url.includes('/api/v1/auth/me') && method === 'GET') {
        return jsonResponse(clientUser);
      }
      if (url.includes('/api/v1/assignments/201/accept') && method === 'POST') {
        const active = {
          ...state.pendingAssignments[0],
          status: 'ACTIVE',
          activatedAt: '2026-12-30T06:00:00Z',
          dataSharingConsentGranted: false
        };
        state = {
          clientBusinessState: 'CLIENT_ASSIGNED',
          activeAssignment: active,
          pendingAssignments: [],
          historicalAssignments: []
        };
        clientUser = { ...clientUser, clientBusinessState: 'CLIENT_ASSIGNED' };
        return jsonResponse(active, 200);
      }
      if (url.includes('/api/v1/assignments/201/consent') && method === 'PUT') {
        const body = JSON.parse(String(init?.body)) as { granted: boolean; policyVersion: string };
        const updated = {
          ...state.activeAssignment!,
          dataSharingConsentGranted: body.granted,
          consentRecordedAt: '2026-12-30T06:10:00Z',
          consentPolicyVersion: body.policyVersion
        };
        state = { ...state, activeAssignment: updated };
        return jsonResponse(updated, 200);
      }
      if (url.includes('/api/v1/assignments/201/end') && method === 'POST') {
        const ended = {
          ...state.activeAssignment!,
          status: 'ENDED',
          endedAt: '2026-12-30T07:00:00Z',
          dataSharingConsentGranted: false
        };
        state = {
          clientBusinessState: 'CLIENT_INDEPENDENT',
          activeAssignment: null,
          pendingAssignments: [],
          historicalAssignments: [ended]
        };
        clientUser = { ...clientUser, clientBusinessState: 'CLIENT_INDEPENDENT' };
        return jsonResponse(ended, 200);
      }
      return jsonResponse({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-client-flow">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    // 1. Sees pending proposal & transparent non-auto-consent notice
    await waitFor(() => {
      expect(screen.getByText('HLV Minh Khôi')).toBeInTheDocument();
    });
    expect(
      screen.getByText(/Chấp nhận phân công không tự động bật chia sẻ dữ liệu sức khỏe/i)
    ).toBeInTheDocument();

    // 2. Accept proposal (FE-UFT02-05)
    fireEvent.click(screen.getByRole('button', { name: /Chấp nhận phân công/i }));

    await waitFor(() => {
      expect(screen.getByText(/Chưa bật chia sẻ dữ liệu/i)).toBeInTheDocument();
    });

    // Consent checkbox MUST be unchecked by default & grant button MUST be disabled
    const consentCheckbox = screen.getByRole('checkbox');
    expect(consentCheckbox).not.toBeChecked();
    const grantBtn = screen.getByRole('button', { name: /Bật chia sẻ dữ liệu/i });
    expect(grantBtn).toBeDisabled();

    // No consent PUT call was triggered by acceptance
    expect(
      fetchSpy.mock.calls.filter(
        ([url, init]) => String(url).includes('/consent') && init?.method === 'PUT'
      )
    ).toHaveLength(0);

    // 3. Explicitly check consent box & submit (FE-UFT02-07 grant)
    fireEvent.click(consentCheckbox);
    expect(consentCheckbox).toBeChecked();
    expect(grantBtn).not.toBeDisabled();
    fireEvent.click(grantBtn);

    await waitFor(() => {
      expect(screen.getByText(/Đang chia sẻ dữ liệu/i)).toBeInTheDocument();
    });
    const grantCall = fetchSpy.mock.calls.find(
      ([url, init]) => String(url).includes('/api/v1/assignments/201/consent') && init?.method === 'PUT'
    );
    expect(JSON.parse(String(grantCall?.[1]?.body))).toEqual({
      granted: true,
      policyVersion: 'cr3-v1'
    });

    // 4. Revoke consent via confirmation modal (FE-UFT02-07 revoke)
    fireEvent.click(screen.getByRole('button', { name: /Thu hồi quyền chia sẻ/i }));
    const revokeDialog = screen.getByRole('dialog', { name: /Xác nhận thu hồi quyền chia sẻ dữ liệu/i });
    fireEvent.click(within(revokeDialog).getByRole('button', { name: /Xác nhận thu hồi quyền chia sẻ/i }));

    await waitFor(() => {
      expect(screen.getByText(/Huấn luyện viên không còn quyền xem dữ liệu sức khỏe của bạn/i)).toBeInTheDocument();
    });
    expect(screen.getByRole('checkbox')).not.toBeChecked();

    // 5. End active assignment via confirmation modal (FE-UFT02-08)
    fireEvent.click(screen.getByRole('button', { name: /Kết thúc đồng hành/i }));
    const endDialog = screen.getByRole('dialog', { name: /Xác nhận kết thúc đồng hành/i });
    fireEvent.click(within(endDialog).getByRole('button', { name: /Xác nhận kết thúc đồng hành/i }));

    await waitFor(() => {
      expect(screen.getByText(/Bạn đang sử dụng CaloViet ở Chế độ Độc lập/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Lịch sử phân công/i)).toBeInTheDocument();
  });

  it('FE-UFT02-06: Client declines PROPOSED assignment and remains in Independent mode', async () => {
    const clientUser = makeUser({
      id: 26,
      email: 'client.decline@example.test',
      displayName: 'Vũ Ngọc Mai',
      role: 'CLIENT',
      clientBusinessState: 'CLIENT_INDEPENDENT'
    });

    let declined = false;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();

      if (url.includes('/api/v1/assignments/me') && method === 'GET') {
        if (!declined) {
          return jsonResponse({
            clientBusinessState: 'CLIENT_INDEPENDENT',
            activeAssignment: null,
            pendingAssignments: [
              {
                id: 301,
                coachId: 10,
                coachDisplayName: 'HLV Minh Khôi',
                coachEmail: 'coach1@example.test',
                clientId: 26,
                assignedByAdminId: 1,
                status: 'PROPOSED',
                proposedAt: '2026-12-30T05:00:00Z',
                dataSharingConsentGranted: false
              }
            ],
            historicalAssignments: []
          });
        }
        return jsonResponse({
          clientBusinessState: 'CLIENT_INDEPENDENT',
          activeAssignment: null,
          pendingAssignments: [],
          historicalAssignments: [
            {
              id: 301,
              coachId: 10,
              coachDisplayName: 'HLV Minh Khôi',
              coachEmail: 'coach1@example.test',
              clientId: 26,
              assignedByAdminId: 1,
              status: 'DECLINED',
              proposedAt: '2026-12-30T05:00:00Z',
              endedAt: '2026-12-30T05:10:00Z',
              dataSharingConsentGranted: false
            }
          ]
        });
      }
      if (url.includes('/api/v1/privacy/consents')) {
        return jsonResponse({ items: [] });
      }
      if (url.includes('/api/v1/auth/me')) {
        return jsonResponse(clientUser);
      }
      if (url.includes('/api/v1/assignments/301/decline') && method === 'POST') {
        declined = true;
        return jsonResponse({ id: 301, status: 'DECLINED', dataSharingConsentGranted: false }, 200);
      }
      return jsonResponse({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-decline">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('HLV Minh Khôi')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /^Từ chối$/i }));
    const dialog = screen.getByRole('dialog', { name: /Xác nhận từ chối đề xuất phân công/i });
    fireEvent.click(within(dialog).getByRole('button', { name: /Xác nhận từ chối/i }));

    await waitFor(() => {
      expect(screen.getByText(/Bạn đã từ chối đề xuất phân công/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/^Đã từ chối$/)).toBeInTheDocument();
    expect(screen.getByText(/Bạn đang sử dụng CaloViet ở Chế độ Độc lập/i)).toBeInTheDocument();
  });

  it('FE-UFT02-09: Coach workspace renders honest empty state, authorized ACTIVE+consented clients with activatedAt, and refreshes roster on 403 COACH_ACCESS_DENIED_OR_REVOKED without logging out', async () => {
    const coachUser = makeUser({
      id: 10,
      email: 'coach1@example.test',
      displayName: 'HLV Minh Khôi',
      role: 'COACH'
    });

    // (a) Empty authorized client list
    const emptyFetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('/api/v1/auth/me')) return jsonResponse(coachUser);
      if (url.includes('/api/v1/coach/clients')) return jsonResponse({ items: [], total: 0 });
      return jsonResponse({}, 404);
    });

    const emptyView = render(
      <MemoryRouter initialEntries={['/coach']}>
        <AuthProvider skipInitialRestore initialUser={coachUser} initialAccessToken="jwt-coach">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Chưa có học viên nào được phân công hoặc đồng ý chia sẻ dữ liệu/i)
      ).toBeInTheDocument();
    });
    expect(screen.getByText('0 học viên')).toBeInTheDocument();
    emptyView.unmount();
    emptyFetch.mockRestore();

    // (b) Authorized client + live access-check -> 403 COACH_ACCESS_DENIED_OR_REVOKED triggers roster invalidation (no logout)
    let clientRevoked = false;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('/api/v1/auth/me')) return jsonResponse(coachUser);
      if (url.includes('/api/v1/coach/clients/25/access-check')) {
        clientRevoked = true;
        return jsonResponse(
          {
            status: 403,
            errorCode: 'COACH_ACCESS_DENIED_OR_REVOKED',
            requestId: 'req-rebac-403',
            messageVi: 'Học viên đã thu hồi quyền chia sẻ dữ liệu hoặc phân công không còn hiệu lực.'
          },
          403
        );
      }
      if (url.includes('/api/v1/coach/clients')) {
        if (clientRevoked) {
          return jsonResponse({ items: [], total: 0 });
        }
        return jsonResponse({
          items: [
            {
              assignmentId: 201,
              clientId: 25,
              clientDisplayName: 'Phạm Hoàng Nam',
              clientEmail: 'client.flow@example.test',
              activatedAt: '2026-12-30T06:00:00Z',
              dataSharingConsentGranted: true,
              consentGrantedAt: '2026-12-30T06:10:00Z'
            }
          ],
          total: 1
        });
      }
      return jsonResponse({}, 404);
    });

    const authView = render(
      <MemoryRouter initialEntries={['/coach']}>
        <AuthProvider skipInitialRestore initialUser={coachUser} initialAccessToken="jwt-coach">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Phạm Hoàng Nam')).toBeInTheDocument();
    });
    expect(screen.getByText('client.flow@example.test')).toBeInTheDocument();
    expect(screen.getByText(/^Đã bật chia sẻ dữ liệu$/)).toBeInTheDocument();
    expect(screen.getByText(/Phạm vi xem từ:/i)).toBeInTheDocument();
    expect(authView.container.textContent ?? '').not.toMatch(FORBIDDEN_INTERNAL_CODES);

    // Click "Kiểm tra ủy quyền" -> receives 403 COACH_ACCESS_DENIED_OR_REVOKED
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra ủy quyền/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /Học viên đã thu hồi quyền chia sẻ dữ liệu/i
      );
    });
    // Coach MUST remain on /coach (NOT logged out) and roster MUST refresh to empty
    expect(screen.getByRole('heading', { level: 1, name: /Xin chào, HLV Minh Khôi/i })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Phạm Hoàng Nam')).not.toBeInTheDocument();
    });
    authView.unmount();
  });

  it('FE-UFT02-10: handles 409 INVALID_ASSIGNMENT_TRANSITION gracefully and restores focus on Escape from confirmation modal', async () => {
    const clientUser = makeUser({
      id: 27,
      email: 'client.invalid@example.test',
      displayName: 'Đỗ Hoàng Yến',
      role: 'CLIENT',
      clientBusinessState: 'CLIENT_INDEPENDENT'
    });

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();

      if (url.includes('/api/v1/assignments/me') && method === 'GET') {
        return jsonResponse({
          clientBusinessState: 'CLIENT_INDEPENDENT',
          activeAssignment: null,
          pendingAssignments: [
            {
              id: 401,
              coachId: 10,
              coachDisplayName: 'HLV Minh Khôi',
              coachEmail: 'coach1@example.test',
              clientId: 27,
              assignedByAdminId: 1,
              status: 'PROPOSED',
              proposedAt: '2026-12-30T05:00:00Z',
              dataSharingConsentGranted: false
            }
          ],
          historicalAssignments: []
        });
      }
      if (url.includes('/api/v1/privacy/consents')) {
        return jsonResponse({ items: [] });
      }
      if (url.includes('/api/v1/assignments/401/accept') && method === 'POST') {
        return jsonResponse(
          {
            status: 409,
            errorCode: 'INVALID_ASSIGNMENT_TRANSITION',
            requestId: 'req-409-trans',
            messageVi: 'Đề xuất phân công này không còn ở trạng thái chờ xác nhận.'
          },
          409
        );
      }
      return jsonResponse({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <AuthProvider skipInitialRestore initialUser={clientUser} initialAccessToken="jwt-invalid">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('HLV Minh Khôi')).toBeInTheDocument();
    });

    // Open decline modal, press Escape -> closes and restores focus to trigger
    const declineTrigger = screen.getByRole('button', { name: /^Từ chối$/i });
    declineTrigger.focus();
    fireEvent.click(declineTrigger);
    expect(screen.getByRole('dialog', { name: /Xác nhận từ chối đề xuất phân công/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(document.activeElement).toBe(declineTrigger);

    // Clicking accept when server returns 409 INVALID_ASSIGNMENT_TRANSITION displays Vietnamese alert
    fireEvent.click(screen.getByRole('button', { name: /Chấp nhận phân công/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /Đề xuất phân công này không còn ở trạng thái chờ xác nhận/i
      );
    });
  });
});
