export const featureFlags = {
  ENABLE_BETA_DASHBOARD: true,
};

export function isFeatureEnabled(flagName: keyof typeof featureFlags): boolean {
  return featureFlags[flagName];
}
