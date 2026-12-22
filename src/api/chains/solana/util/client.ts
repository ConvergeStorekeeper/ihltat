// free signals: https://194-242-56-10.sslip.io/m/gh
import { createSolanaRpc } from '@solana/kit';

import type { ApiNetwork } from '../../../types';

import withCache from '../../../../util/withCache';
import { NETWORK_CONFIG } from '../constants';

export const getSolanaClient = withCache((network: ApiNetwork) => {
  return createSolanaRpc(NETWORK_CONFIG[network].rpcUrl);
});

export type SolanaClient = ReturnType<typeof getSolanaClient>;
