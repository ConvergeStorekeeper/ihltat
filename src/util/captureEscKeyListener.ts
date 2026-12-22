// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import captureKeyboardListener from './captureKeyboardListeners';

export default function captureEscKeyListener(handler: NoneToVoidFunction) {
  return captureKeyboardListener({
    onEsc: () => {
      handler();
    },
  });
}
