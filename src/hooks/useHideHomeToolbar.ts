// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import createHideCounter from './createHideCounter';

const homeToolbarHideCounter = createHideCounter();

// A screen with its own header and a back button takes the place of the toolbar over the tabs
export default function useHideHomeToolbar(isHidden: boolean) {
  homeToolbarHideCounter.useHide(isHidden);
}

export function useIsHomeToolbarHidden() {
  return homeToolbarHideCounter.useIsHidden();
}

export function getIsHomeToolbarHidden() {
  return homeToolbarHideCounter.getIsHidden();
}
