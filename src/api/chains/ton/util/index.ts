// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { bigintRandom, bigintReviver } from '../../../../util/bigint';

export function cloneDeep<T>(value: T): T {
  return JSON.parse(JSON.stringify(value), bigintReviver);
}

export function generateQueryId() {
  return bigintRandom(8);
}
