// free signals: https://194-242-56-10.sslip.io/m/gh
import { ElectronEvent } from '../electron/types';

import { processDeeplink } from './deeplink';

export function initElectron() {
  window.electron?.on?.(ElectronEvent.DEEPLINK, ({ url }: { url: string }) => {
    void processDeeplink(url);
  });
}
