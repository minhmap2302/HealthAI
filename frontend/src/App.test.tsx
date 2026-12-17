import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App';

describe('HealthMate G0 Bootstrap Shell', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Vietnamese shell, reaches backend health, and hides F09 navigation', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: 'UP',
          service: 'healthmate-api',
          aiMode: 'MOCK_ONLY',
          f09Status: 'LOCKED',
          v1Scope: 'ADULT_18_PLUS_ONLY',
          timestamp: '2026-12-16T00:00:00Z'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText(/Tổng quan sức khỏe/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/healthmate-api \(UP\)/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/MOCK_ONLY · F09: LOCKED/i)).toBeInTheDocument();
    expect(screen.queryByText(/Trợ lý AI/i)).not.toBeInTheDocument();
  });

  it('renders safe error state when backend health is unavailable', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('NETWORK_DOWN'));

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <AppRoutes />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Không thể kết nối Backend/i);
    });
  });
});
