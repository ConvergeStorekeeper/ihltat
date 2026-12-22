// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
let resolvePromise: NoneToVoidFunction;
const preloadPromise = new Promise<void>((resolve) => {
  resolvePromise = resolve;
});

export function resolveDataPreloadPromise() {
  resolvePromise();
}

export async function waitDataPreload() {
  await preloadPromise;
}
