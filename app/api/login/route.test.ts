import { describe, it, expect, beforeEach } from 'vitest';
import { POST } from './route';
import { setCurrentUser } from '@/lib/mockData';

describe('POST /api/login', () => {
  beforeEach(() => {
    setCurrentUser(null);
  });

  it('should successfully login with valid credentials', async () => {
    const request = new Request('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'demo@example.com',
        password: 'test123',
      }),
    });

    const response = await POST(request as any);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.user).toEqual({
      id: '1',
      email: 'demo@example.com',
      name: 'Demo User',
      plan: 'free',
    });
  });

  it('should return error for missing email', async () => {
    const request = new Request('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        password: 'test123',
      }),
    });

    const response = await POST(request as any);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error.message).toBe('Email is required');
    expect(data.error.code).toBe('BAD_REQUEST');
  });

  it('should return error for invalid credentials', async () => {
    const request = new Request('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'nonexistent@example.com',
        password: 'test123',
      }),
    });

    const response = await POST(request as any);
    const data = await response.json();

    expect(response.status).toBe(401);
    expect(data.error.message).toBe('Invalid credentials');
    expect(data.error.code).toBe('UNAUTHORIZED');
  });
});
