// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { getIsInBackground } from '../util/backgroundMode';
import useDerivedState from './useDerivedState';

export default function useIsInForeground() {
  return !useDerivedState(getIsInBackground);
}
