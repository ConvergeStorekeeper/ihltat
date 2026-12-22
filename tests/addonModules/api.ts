// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ApiAddon } from '../../src/api/addons';

import { loadAddonModules } from './load';

export default loadAddonModules<ApiAddon>('api');
