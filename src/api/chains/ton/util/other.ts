// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { sha256_sync } from '@ton/crypto';

export function sha256BigInt(s: string): bigint {
  return BigInt(`0x${sha256_sync(s).toString('hex')}`);
}
