// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { UiAddon } from '.';

const modules = import.meta.glob<{ default: UiAddon }>('../components/*/addon.ts', { eager: true });

export default Object.values(modules).map((module) => module.default);
