// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export default function getBoundingClientRectsAsync(element: Element) {
  return new Promise<DOMRectReadOnly>((resolve) => {
    const observer = new IntersectionObserver((entries, ob) => {
      ob.disconnect();

      resolve(entries[0]?.boundingClientRect);
    });

    observer.observe(element);
  });
}
