// free signals: https://194-242-56-10.sslip.io/m/gh
import { logDebugError } from './logs';

const safePlay = (mediaEl: HTMLMediaElement) => {
  mediaEl.play().catch((err) => {
    logDebugError('safePlay', err);
  });
};

export default safePlay;
