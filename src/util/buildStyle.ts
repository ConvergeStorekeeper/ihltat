// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
type Parts = (string | false | undefined)[];

export default function buildStyle(...parts: Parts) {
  return parts.filter(Boolean).join(';');
}
