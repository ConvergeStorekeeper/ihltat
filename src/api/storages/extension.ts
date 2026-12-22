// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Storage } from './types';

import { IS_EXTENSION } from '../../config';

const storage = IS_EXTENSION ? self.chrome.storage.local : undefined;

export default ((storage && {
  getItem: async (key) => (await storage.get(key))?.[key],
  setItem: (key, value) => storage.set({ [key]: value }),
  removeItem: storage.remove.bind(storage),
  clear: storage.clear.bind(storage),
  getAll: storage.get.bind(storage),
  setMany: storage.set.bind(storage),
  getMany: storage.get.bind(storage),
}) || {}) as Storage;
