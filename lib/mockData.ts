export interface UserPreferences {
  theme: 'light' | 'dark';
  emailNotifications: boolean;
  language: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'pro' | 'enterprise';
  hashedPassword?: string;
  preferences?: UserPreferences;
}

// Password for demo users is "test123" - hashed with bcrypt
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    plan: 'free',
    hashedPassword: '$2b$10$ELrksZ.YDrlQoYniLODfn.uyMO1dVMwH2c5G9n8VhHwpb/yhH7Cvm',
  },
  {
    id: '2',
    email: 'pro@example.com',
    name: 'Pro User',
    plan: 'pro',
    hashedPassword: '$2b$10$ELrksZ.YDrlQoYniLODfn.uyMO1dVMwH2c5G9n8VhHwpb/yhH7Cvm',
    preferences: {
      theme: 'dark',
      emailNotifications: true,
      language: 'en',
    },
  },
];

let currentUser: User | null = mockUsers[0];

export function getCurrentUser(): User | null {
  return currentUser;
}

export function setCurrentUser(user: User | null): void {
  currentUser = user;
}

export function loginUser(email: string): User | null {
  const user = mockUsers.find(u => u.email === email);
  if (user) {
    setCurrentUser(user);
    return user;
  }
  return null;
}

export function logoutUser(): void {
  setCurrentUser(null);
}
