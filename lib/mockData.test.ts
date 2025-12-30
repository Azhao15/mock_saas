import { describe, it, expect, beforeEach } from 'vitest';
import { 
  getCurrentUser, 
  setCurrentUser, 
  mockUsers, 
  defaultPreferences,
  UserPreferences 
} from './mockData';

describe('mockData', () => {
  beforeEach(() => {
    setCurrentUser(null);
  });

  describe('defaultPreferences', () => {
    it('should export a valid defaultPreferences object', () => {
      expect(defaultPreferences).toBeDefined();
      expect(defaultPreferences.theme).toBe('light');
      expect(defaultPreferences.emailNotifications).toBe(false);
      expect(defaultPreferences.language).toBe('en');
    });

    it('should have all required UserPreferences fields', () => {
      const prefs: UserPreferences = defaultPreferences;
      expect(prefs.theme).toBeDefined();
      expect(prefs.emailNotifications).toBeDefined();
      expect(prefs.language).toBeDefined();
    });
  });

  describe('user preferences handling', () => {
    it('should handle user without preferences (demo user)', () => {
      const demoUser = mockUsers.find(u => u.email === 'demo@example.com');
      expect(demoUser).toBeDefined();
      expect(demoUser?.preferences).toBeUndefined();
      
      const theme = demoUser?.preferences?.theme ?? defaultPreferences.theme;
      const language = demoUser?.preferences?.language ?? defaultPreferences.language;
      const emailNotifications = demoUser?.preferences?.emailNotifications ?? defaultPreferences.emailNotifications;
      
      expect(theme).toBe('light');
      expect(language).toBe('en');
      expect(emailNotifications).toBe(false);
    });

    it('should handle user with preferences (pro user)', () => {
      const proUser = mockUsers.find(u => u.email === 'pro@example.com');
      expect(proUser).toBeDefined();
      expect(proUser?.preferences).toBeDefined();
      
      const theme = proUser?.preferences?.theme ?? defaultPreferences.theme;
      const language = proUser?.preferences?.language ?? defaultPreferences.language;
      const emailNotifications = proUser?.preferences?.emailNotifications ?? defaultPreferences.emailNotifications;
      
      expect(theme).toBe('dark');
      expect(language).toBe('en');
      expect(emailNotifications).toBe(true);
    });

    it('should handle null user gracefully', () => {
      setCurrentUser(null);
      const user = getCurrentUser();
      expect(user).toBeNull();
      
      const theme = user?.preferences?.theme ?? defaultPreferences.theme;
      const language = user?.preferences?.language ?? defaultPreferences.language;
      const emailNotifications = user?.preferences?.emailNotifications ?? defaultPreferences.emailNotifications;
      
      expect(theme).toBe('light');
      expect(language).toBe('en');
      expect(emailNotifications).toBe(false);
    });
  });
});
