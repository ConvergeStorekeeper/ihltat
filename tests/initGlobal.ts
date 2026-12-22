// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { setGlobal } from '../src/global';
import { INITIAL_STATE } from '../src/global/initialState';
import { cloneDeep } from '../src/util/iteratees';

setGlobal(cloneDeep(INITIAL_STATE));
