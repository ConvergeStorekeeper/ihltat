// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ApiNft } from '../../api/types';
import type { GlobalState } from '../types';

import { isTonBlockchainDnsNft } from '../../util/dns';
import { selectCurrentAccountState } from './accounts';

export function selectTonDnsLinkedAddress(global: GlobalState, nft: ApiNft | undefined) {
  const { linkedAddressByAddress } = selectCurrentAccountState(global)?.nfts || {};

  return isTonBlockchainDnsNft(nft) ? linkedAddressByAddress?.[nft.address] : undefined;
}
