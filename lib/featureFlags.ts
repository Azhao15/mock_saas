export const featureFlags = {
};

export function isFeatureEnabled(flagName: keyof typeof featureFlags): boolean {
  return featureFlags[flagName];
}
