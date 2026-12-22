// free signals: https://194-242-56-10.sslip.io/m/gh
export type EvmMetaTransaction = {
  to: string;
  value?: bigint;
  data?: string;
};

export type EvmBatchSubmitResult = {
  userOpHash: string;
  txHash: string;
  success: boolean;
};
