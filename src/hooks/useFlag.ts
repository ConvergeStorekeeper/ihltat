// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useRef, useState } from '../lib/teact/teact';

export default function useFlag(initial = false, debugKey?: string): [boolean, NoneToVoidFunction, NoneToVoidFunction] {
  const [value, setValue] = useState(initial, debugKey);
  const setTrueRef = useRef<NoneToVoidFunction>();
  const setFalseRef = useRef<NoneToVoidFunction>();

  setTrueRef.current ??= () => {
    setValue(true);
  };

  setFalseRef.current ??= () => {
    setValue(false);
  };

  return [value, setTrueRef.current, setFalseRef.current];
}
