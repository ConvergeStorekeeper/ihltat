// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export function formatPriceImpact(priceImpact: number | undefined) {
  if (priceImpact === undefined) return undefined;

  // The swap service reports an impact the venue does not measure as a negative number
  return priceImpact < 0 ? '—' : `${priceImpact}%`;
}
