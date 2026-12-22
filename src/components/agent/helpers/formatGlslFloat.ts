// free signals: https://194-242-56-10.sslip.io/m/gh
// GLSL takes a float literal only with its point
export default function formatGlslFloat(value: number) {
  return Number.isInteger(value) ? value.toFixed(1) : String(value);
}
