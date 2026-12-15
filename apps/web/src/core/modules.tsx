export interface PlatformModule {
  id: string;
  label: string;
  path: string;
  enabled?: boolean;
}

export const PLATFORM_MODULES: PlatformModule[] = [];

export function getEnabledModules(
  modules: PlatformModule[] = PLATFORM_MODULES,
  flags: Record<string, boolean> = {},
): PlatformModule[] {
  return modules.filter((mod) => {
    if (Object.prototype.hasOwnProperty.call(flags, mod.id)) {
      return Boolean(flags[mod.id]);
    }
    return mod.enabled !== false;
  });
}
