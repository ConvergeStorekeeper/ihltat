// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type React from '../lib/teact/teact';

import { stopEvent } from '../util/domEvents';
import useLastCallback from './useLastCallback';

/**
 * Presses an element that acts as a button on Enter or Space. A key on a button inside it stays that button's, so a
 * card keeps its own actions.
 */
export default function useButtonKeyDown(onPress: NoneToVoidFunction) {
  return useLastCallback((e: React.KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== ' ')) return;

    stopEvent(e);
    onPress();
  });
}
