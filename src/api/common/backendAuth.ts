// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ApiTonWallet } from '../types';

import { fetchStoredWallet } from './accounts';

export async function getStoredBackendAuthToken(accountId: string) {
  return formatBackendAuthToken(await fetchStoredWallet(accountId, 'ton'));
}

export function formatBackendAuthToken({ authToken, publicKey }: Pick<ApiTonWallet, 'authToken' | 'publicKey'>) {
  if (!authToken) return undefined;

  if (publicKey) {
    return `${authToken}:${publicKey}`;
  }

  return authToken;
}
