// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { addActionHandler, setGlobal } from '../../index';
import { updateCurrentWalletConnectPay } from '../../reducers';

addActionHandler('clearWalletConnectPayError', (global) => {
  global = updateCurrentWalletConnectPay(global, { error: undefined });
  setGlobal(global);
});
