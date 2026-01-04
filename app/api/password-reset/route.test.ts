import { describe, it, expect, beforeEach } from 'vitest';
import { POST } from './route';
import { setCurrentUser } from '@/lib/mockData';

describe('POST /api/password-reset', () => {
  beforeEach(() => {
    setCurrentUser(null);
  });

  it('should successfully send password reset email for valid user', async () => {
    const request = new Request('http://localhost:3000/api/password-reset', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'demo@example.com',
      }),
    });

    const response = await POST(request as any);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.message).toBe('Password reset email sent');
  });

  it('should return error for missing email', async () => {
    const request = new Request('http://localhost:3000/api/password-reset', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });

    const response = await POST(request as any);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Email is required');
  });

  it('should return error for empty email', async () => {
    const request = new Request('http://localhost:3000/api/password-reset', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: '   ',
      }),
    });

    const response = await POST(request as any);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Email is required');
  });

  it('should return error for non-existent user', async () => {
    const request = new Request('http://localhost:3000/api/password-reset', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'nonexistent@example.com',
      }),
    });

    const response = await POST(request as any);
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data.error).toBe('No account found with this email');
  });
});
