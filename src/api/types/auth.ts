// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { getAccountChains } from '../common/accounts';

export interface ApiAuthImportViewAccountResult {
  accountId: string;
  title?: string;
  byChain: ReturnType<typeof getAccountChains>;
  isTemporary?: true;
}
