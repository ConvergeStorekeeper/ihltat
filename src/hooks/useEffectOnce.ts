// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useEffect } from '../lib/teact/teact';

function useEffectOnce(effect: React.EffectCallback) {
  // eslint-disable-next-line react-hooks-static-deps/exhaustive-deps
  useEffect(effect, []);
}

export default useEffectOnce;
