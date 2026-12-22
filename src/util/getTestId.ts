// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SHOULD_RENDER_TEST_IDS } from '../config';

export default function getTestId(id: string) {
  return SHOULD_RENDER_TEST_IDS ? id : undefined;
}
