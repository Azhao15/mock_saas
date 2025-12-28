import { UserEntity } from "@/domain/user/user.entity";
import { EmailVO } from "@/domain/user/value-objects/email.vo";
import { NameVO } from "@/domain/user/value-objects/name.vo";

export interface UserPreferences {
  theme: "light" | "dark";
  emailNotifications: boolean;
  language: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  plan: "free" | "pro" | "enterprise";
  preferences?: UserPreferences;
}

export const mockUsers: User[] = [
  {
    id: "1",
    email: "demo@example.com",
    name: "Demo User",
    plan: "free",
  },
  {
    id: "2",
    email: "pro@example.com",
    name: "Pro User",
    plan: "pro",
    preferences: {
      theme: "dark",
      emailNotifications: true,
      language: "en",
    },
  },
];
let currentUser: User | null = mockUsers[0];

export function getCurrentUser(): User | null {
  if (!currentUser) {
    return null;
  }

  const email = new EmailVO(currentUser.email);
  const name = new NameVO(currentUser.name);

  const userEntity = UserEntity.create(
    currentUser.id,
    email,
    name,
    currentUser.plan,
    currentUser.preferences
  );

  const outputUser: User = {
    id: userEntity.id,
    email: userEntity.email,
    name: userEntity.name,
    plan: userEntity.plan,
    preferences: userEntity.preferences,
  };

  return outputUser;
}

export function setCurrentUser(user: User | null): void {
  if (!user) {
    currentUser = null;
    return;
  }
  const email = new EmailVO(user.email);
  const name = new NameVO(user.name);
  currentUser = {
    id: user.id,
    email: email.email,
    name: name.name,
    plan: user.plan,
    preferences: user.preferences,
  };
}

export function loginUser(email: string): User | null {
  const user = mockUsers.find((u) => u.email === email);
  if (user) {
    setCurrentUser(user);
    return user;
  }
  return null;
}

export function logoutUser(): void {
  setCurrentUser(null);
}
