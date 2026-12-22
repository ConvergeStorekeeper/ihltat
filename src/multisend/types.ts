// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface TransferRow {
  receiver: string;
  amount: string;
  tokenIdentifier: string;
  comment?: string;
  resolvedTokenInfo?: {
    tokenAddress: string;
    symbol: string;
    name: string;
    decimals: number;
  };
  resolvedAddress?: string;
}

export interface ValidationError {
  line: number;
  column: number;
  reason: string;
}
