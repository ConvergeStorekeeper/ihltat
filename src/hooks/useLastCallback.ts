// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useRef } from '../lib/teact/teact';

import { useStateRef } from './useStateRef';

export default function useLastCallback<T extends AnyFunction>(callback?: T) {
  const ref = useStateRef(callback);
  const stableRef = useRef<T>();

  stableRef.current ??= ((...args: Parameters<T>) => ref.current?.(...args)) as T;

  return stableRef.current;
}
