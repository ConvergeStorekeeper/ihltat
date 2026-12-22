// free signals: https://194-242-56-10.sslip.io/m/gh
import { IS_GRAM_WALLET } from '../config';

export function buildMfaStartParam(id: string) {
  return `${IS_GRAM_WALLET ? 'g' : 'm'}_${id}`;
}
