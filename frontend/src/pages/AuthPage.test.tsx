import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FAIL_CLOSED_ELIGIBILITY,
  refreshSession,
  resolveFailClosedEligibility,
  type AgeEligibilitySummary
} from '../api/authClient';
import { AuthProvider } from '../auth/AuthContext';
import { AuthPage } from './AuthPage';

describe('AUTH-18 CaloViet Authentication & Consent UI', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('requires 18+ confirmation and core consent while keeping optional AI consent unchecked by default', async () => {
    render(
      <MemoryRouter initialEntries={['/register']}>
        <AuthProvider skipInitialRestore>
          <AuthPage initialMode="register" />
        </AuthProvider>
      </MemoryRouter>
    );

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(3);
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();
    expect(checkboxes[2]).not.toBeChecked();

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'adult@example.vn' } });
    fireEvent.change(screen.getByLabelText(/Mật khẩu/i), { target: { value: 'StrongPass123!' } });
    fireEvent.click(screen.getByRole('button', { name: /Tạo tài khoản/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/kiểm tra lại thông tin đăng ký/i);
    });
  });

  it('submits login and displays Vietnamese RFC 7807 error on invalid credentials', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: 401,
          errorCode: 'INVALID_CREDENTIALS',
          requestId: 'req-test-1',
          messageVi: 'Email hoặc mật khẩu không chính xác.'
        }),
        { status: 401, headers: { 'Content-Type': 'application/problem+json' } }
      )
    );

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthProvider skipInitialRestore>
          <AuthPage initialMode="login" />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'user@example.vn' } });
    fireEvent.change(screen.getByLabelText(/Mật khẩu/i), { target: { value: 'WrongPass123!' } });
    fireEvent.click(screen.getByRole('button', { name: /^Đăng nhập$/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Email hoặc mật khẩu không chính xác/i);
    });
  });

  it('AUTH-R03 deduplicates concurrent refreshSession calls into a single network request', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve(
                new Response(
                  JSON.stringify({
                    accessToken: 'jwt-single-flight',
                    tokenType: 'Bearer',
                    expiresInSeconds: 900,
                    user: { id: 1, email: 'sf@example.vn', accountStatus: 'ACTIVE', ageConfirmed18Plus: true, consents: [] }
                  }),
                  { status: 200, headers: { 'Content-Type': 'application/json' } }
                )
              ),
            20
          )
        )
    );

    const [a, b] = await Promise.all([refreshSession(), refreshSession()]);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(a.accessToken).toBe('jwt-single-flight');
    expect(b.accessToken).toBe('jwt-single-flight');
  });

  it('CR2-AC-10 fails closed when eligibility is missing, malformed, or unknown', () => {
    expect(resolveFailClosedEligibility(undefined)).toEqual(FAIL_CLOSED_ELIGIBILITY);
    expect(resolveFailClosedEligibility(null)).toEqual(FAIL_CLOSED_ELIGIBILITY);
    expect(
      resolveFailClosedEligibility({ ageBand: 'UNEXPECTED_BAND' as AgeEligibilitySummary['ageBand'] })
    ).toEqual(FAIL_CLOSED_ELIGIBILITY);
    expect(resolveFailClosedEligibility({ ageBand: 'ADULT_18_PLUS' })).toEqual(FAIL_CLOSED_ELIGIBILITY);
  });

  it('CR2-AC-06 preserves server-derived adult and synthetic under-18 capability contracts', () => {
    const adult = resolveFailClosedEligibility({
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
    });
    expect(adult.ageBand).toBe('ADULT_18_PLUS');
    expect(adult.capabilities.adultHealthCalculator).toBe(true);
    expect(adult.capabilities.aiCompanion).toBe(false);

    const syntheticMinor = resolveFailClosedEligibility({
      ageBand: 'UNDER_18_SYNTHETIC_DEMO',
      isSyntheticDemo: true,
      policyVersion: 'cr2-v1',
      capabilities: {
        adultHealthCalculator: false,
        weightLossGoal: false,
        neutralNutritionLog: true,
        aiVisionScan: false,
        aiCompanion: false,
        guardianWorkflow: false
      }
    });
    expect(syntheticMinor.ageBand).toBe('UNDER_18_SYNTHETIC_DEMO');
    expect(syntheticMinor.isSyntheticDemo).toBe(true);
    expect(syntheticMinor.capabilities.adultHealthCalculator).toBe(false);
    expect(syntheticMinor.capabilities.weightLossGoal).toBe(false);
    expect(syntheticMinor.capabilities.neutralNutritionLog).toBe(true);
  });
});
