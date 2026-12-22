// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { getActions } from '../../../global';

export function openStaking(stakingId?: string) {
  const { changeCurrentStaking, openStakingInfoOrStart } = getActions();

  if (stakingId) changeCurrentStaking({ stakingId });

  openStakingInfoOrStart();
}
