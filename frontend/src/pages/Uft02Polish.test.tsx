import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { type UserSummary } from '../api/authClient';
import { AuthProvider } from '../auth/AuthContext';
import {
  CaloVietDatePicker,
  getMaxAdultBirthDateIso,
  parseDateInputToIso
} from '../components/ui/CaloVietDatePicker';

function makeAdmin(): UserSummary {
  return {
    id: 1,
    email: 'admin@example.test',
    displayName: 'Admin Polish',
    role: 'ADMIN',
    accountStatus: 'ACTIVE',
    ageConfirmed18Plus: true,
    consents: []
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

describe('HM-UFT-02-POLISH Regression Suite (BUG-002, BUG-003, BUG-004)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('BUG-002: renders STT sequence numbers across pagination and filter resets while keeping internal DB IDs for API calls', async () => {
    const page0Items = [
      {
        id: 901,
        coachId: 10,
        coachDisplayName: 'HLV Một',
        coachEmail: 'c1@example.test',
        clientId: 20,
        clientDisplayName: 'KH Một',
        clientEmail: 'u1@example.test',
        assignedByAdminId: 1,
        status: 'ACTIVE',
        proposedAt: '2026-12-30T05:00:00Z',
        activatedAt: '2026-12-30T05:10:00Z',
        dataSharingConsentGranted: true
      },
      {
        id: 888,
        coachId: 11,
        coachDisplayName: 'HLV Hai',
        coachEmail: 'c2@example.test',
        clientId: 21,
        clientDisplayName: 'KH Hai',
        clientEmail: 'u2@example.test',
        assignedByAdminId: 1,
        status: 'PROPOSED',
        proposedAt: '2026-12-30T04:00:00Z',
        activatedAt: null,
        dataSharingConsentGranted: false
      }
    ];

    const page1Items = [
      {
        id: 777,
        coachId: 12,
        coachDisplayName: 'HLV Ba',
        coachEmail: 'c3@example.test',
        clientId: 22,
        clientDisplayName: 'KH Ba',
        clientEmail: 'u3@example.test',
        assignedByAdminId: 1,
        status: 'ENDED',
        proposedAt: '2026-12-29T04:00:00Z',
        endedAt: '2026-12-29T05:00:00Z',
        dataSharingConsentGranted: false
      }
    ];

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      if (url.includes('/api/v1/admin/assignments/901/end') && method === 'POST') {
        return jsonResponse({ ...page0Items[0], status: 'ENDED', dataSharingConsentGranted: false });
      }
      if (url.includes('/api/v1/admin/assignments') && method === 'GET') {
        if (url.includes('status=PROPOSED')) {
          return jsonResponse({ items: [page0Items[1]], page: 0, size: 20, totalElements: 1, totalPages: 1 });
        }
        if (url.includes('page=1')) {
          return jsonResponse({ items: page1Items, page: 1, size: 20, totalElements: 21, totalPages: 2 });
        }
        return jsonResponse({ items: page0Items, page: 0, size: 20, totalElements: 21, totalPages: 2 });
      }
      return jsonResponse({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/admin/assignments']}>
        <AuthProvider skipInitialRestore initialUser={makeAdmin()} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('KH Một')).toBeInTheDocument();
    });

    // Header must say STT and rows must render 1, 2 (NOT #901, #888)
    expect(screen.getByRole('columnheader', { name: 'STT' })).toBeInTheDocument();
    const bodyRowsP0 = screen.getAllByRole('row').slice(1);
    expect(within(bodyRowsP0[0]).getAllByRole('cell')[0]).toHaveTextContent('1');
    expect(within(bodyRowsP0[1]).getAllByRole('cell')[0]).toHaveTextContent('2');
    expect(screen.queryByText('#901')).not.toBeInTheDocument();

    // Navigate to Page 2 -> sequence continues at 21 (page=1 * size=20 + 1)
    fireEvent.click(screen.getByRole('button', { name: /Trang sau/i }));
    await waitFor(() => {
      expect(screen.getByText('KH Ba')).toBeInTheDocument();
    });
    const bodyRowsP1 = screen.getAllByRole('row').slice(1);
    expect(within(bodyRowsP1[0]).getAllByRole('cell')[0]).toHaveTextContent('21');

    // Filter resets to page 0 and recalculates STT starting from 1
    fireEvent.click(screen.getByRole('button', { name: /^Chờ xác nhận$/i }));
    await waitFor(() => {
      expect(screen.getByText('KH Hai')).toBeInTheDocument();
    });
    const filteredRows = screen.getAllByRole('row').slice(1);
    expect(within(filteredRows[0]).getAllByRole('cell')[0]).toHaveTextContent('1');

    // Switch back to ALL and end first row -> must send real DB ID 901 internally
    fireEvent.click(screen.getByRole('button', { name: /^Tất cả trạng thái$/i }));
    await waitFor(() => {
      expect(screen.getByText('KH Một')).toBeInTheDocument();
    });
    fireEvent.click(screen.getAllByRole('button', { name: /Kết thúc phân công/i })[0]);
    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: /Xác nhận kết thúc phân công/i }));

    await waitFor(() => {
      expect(
        fetchSpy.mock.calls.some(([url]) => String(url).includes('/api/v1/admin/assignments/901/end'))
      ).toBe(true);
    });
  });

  it('BUG-003: renders live Vietnam clock + countdown for valid invitation and disables copy actions when expired', async () => {
    const futureIso = new Date(Date.now() + 2 * 3600 * 1000 + 15 * 60 * 1000).toISOString();
    const expiredIso = new Date(Date.now() - 60 * 1000).toISOString();

    let provisionCount = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const method = (init?.method ?? 'GET').toUpperCase();
      if (url.includes('/api/v1/admin/users')) {
        return jsonResponse({ items: [], page: 0, size: 20, totalElements: 0, totalPages: 0 });
      }
      if (url.includes('/api/v1/admin/coaches') && method === 'POST') {
        provisionCount += 1;
        return jsonResponse(
          {
            coachUserId: 50 + provisionCount,
            accountStatus: 'INVITED',
            invitationExpiresAt: provisionCount === 1 ? futureIso : expiredIso,
            oneTimeActivationToken: `tok-synth-${provisionCount}`,
            activationPath: `/activate-invite?token=tok-synth-${provisionCount}`
          },
          201
        );
      }
      return jsonResponse({}, 404);
    });

    render(
      <MemoryRouter initialEntries={['/admin/users']}>
        <AuthProvider skipInitialRestore initialUser={makeAdmin()} initialAccessToken="jwt-admin">
          <AppRoutes />
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /\+ Cấp tài khoản Huấn luyện viên/i })).toBeInTheDocument();
    });

    // 1. Active future invitation
    fireEvent.click(screen.getByRole('button', { name: /\+ Cấp tài khoản Huấn luyện viên/i }));
    const dialog1 = screen.getByRole('dialog');
    fireEvent.change(within(dialog1).getByLabelText(/Email Huấn luyện viên/i), { target: { value: 'c.future@example.test' } });
    fireEvent.change(within(dialog1).getByLabelText(/Tên hiển thị/i), { target: { value: 'HLV Future' } });
    fireEvent.click(within(dialog1).getByRole('button', { name: /Tạo lời mời kích hoạt/i }));

    await waitFor(() => {
      expect(within(dialog1).getByTestId('invitation-time-panel')).toBeInTheDocument();
    });
    expect(within(dialog1).getByText(/Giờ hiện tại \(Việt Nam\)/i)).toBeInTheDocument();
    expect(within(dialog1).getByText(/Hết hạn thực tế \(theo máy chủ\)/i)).toBeInTheDocument();
    expect(within(dialog1).getByTestId('invitation-countdown').textContent).toMatch(/02 giờ 1[45] phút/);
    expect(within(dialog1).getByRole('button', { name: /Sao chép link/i })).not.toBeDisabled();
    expect(within(dialog1).getByRole('button', { name: /Sao chép mã/i })).not.toBeDisabled();

    fireEvent.click(within(dialog1).getByRole('button', { name: /Tôi đã lưu mã kích hoạt/i }));

    // 2. Expired invitation disables copy actions clearly
    fireEvent.click(screen.getByRole('button', { name: /\+ Cấp tài khoản Huấn luyện viên/i }));
    const dialog2 = screen.getByRole('dialog');
    fireEvent.change(within(dialog2).getByLabelText(/Email Huấn luyện viên/i), { target: { value: 'c.expired@example.test' } });
    fireEvent.change(within(dialog2).getByLabelText(/Tên hiển thị/i), { target: { value: 'HLV Expired' } });
    fireEvent.click(within(dialog2).getByRole('button', { name: /Tạo lời mời kích hoạt/i }));

    await waitFor(() => {
      expect(within(dialog2).getByText(/Lời mời kích hoạt đã hết hạn/i)).toBeInTheDocument();
    });
    expect(within(dialog2).getByTestId('invitation-countdown')).toHaveTextContent(/00 giờ 00 phút 00 giây \(Đã hết hạn\)/i);
    expect(within(dialog2).getByRole('button', { name: /Sao chép link/i })).toBeDisabled();
    expect(within(dialog2).getByRole('button', { name: /Sao chép mã/i })).toBeDisabled();
  });

  it('BUG-004: validates DD/MM/YYYY direct entry, leap years, invalid dates, calendar month/year selection, Escape focus restoration, and 18+ maxDate bounds', () => {
    // Pure parser checks
    expect(parseDateInputToIso('29/02/2000')).toMatchObject({ iso: '2000-02-29', error: null });
    expect(parseDateInputToIso('29/02/2023').iso).toBeNull();
    expect(parseDateInputToIso('29/02/2023').error).toMatch(/tối đa 28 ngày/i);
    expect(parseDateInputToIso('31/04/1995').iso).toBeNull();
    expect(parseDateInputToIso('15/06/1994')).toMatchObject({ iso: '1994-06-15', error: null });

    const onChange = vi.fn();
    const maxAdult = getMaxAdultBirthDateIso(new Date(2026, 11, 30)); // 2008-12-30
    expect(maxAdult).toBe('2008-12-30');

    render(
      <CaloVietDatePicker
        id="test-dob"
        value=""
        onChange={onChange}
        maxDate={maxAdult}
      />
    );

    const input = screen.getByPlaceholderText('DD/MM/YYYY') as HTMLInputElement;
    // No arbitrary default date of birth
    expect(input.value).toBe('');

    // Invalid date feedback
    fireEvent.change(input, { target: { value: '29/02/2023' } });
    expect(screen.getByRole('alert')).toHaveTextContent(/tối đa 28 ngày/i);

    // Valid leap-year direct keyboard entry -> emits canonical ISO
    fireEvent.change(input, { target: { value: '29/02/2000' } });
    expect(onChange).toHaveBeenLastCalledWith('2000-02-29');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    // Open calendar popup -> test Escape focus restoration
    const calBtn = screen.getByRole('button', { name: /Mở lịch chọn ngày/i });
    fireEvent.click(calBtn);
    expect(screen.getByRole('dialog', { name: /Lịch chọn ngày sinh/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(calBtn);

    // Re-open calendar -> verify ineligible day (31/12/2008 > 2008-12-30) is disabled, then pick 15/05/1990
    fireEvent.click(calBtn);
    const calDialog = screen.getByRole('dialog', { name: /Lịch chọn ngày sinh/i });
    const monthSelect = within(calDialog).getByLabelText(/Chọn tháng/i);
    const yearSelect = within(calDialog).getByLabelText(/Chọn năm/i);
    fireEvent.change(yearSelect, { target: { value: '2008' } });
    fireEvent.change(monthSelect, { target: { value: '12' } });
    expect(within(calDialog).getByRole('button', { name: 'Ngày 31 tháng 12 năm 2008' })).toBeDisabled();

    fireEvent.change(yearSelect, { target: { value: '1990' } });
    fireEvent.change(monthSelect, { target: { value: '5' } });
    fireEvent.click(within(calDialog).getByRole('button', { name: 'Ngày 15 tháng 5 năm 1990' }));
    expect(onChange).toHaveBeenLastCalledWith('1990-05-15');
    expect(input.value).toBe('15/05/1990');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
