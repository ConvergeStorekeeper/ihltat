// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useRef, useState } from '../lib/teact/teact';

export default function useForceUpdate() {
  const [, setTrigger] = useState<boolean>(false);
  const forceUpdateRef = useRef<NoneToVoidFunction>();

  forceUpdateRef.current ??= () => {
    setTrigger((trigger) => !trigger);
  };

  return forceUpdateRef.current;
}
