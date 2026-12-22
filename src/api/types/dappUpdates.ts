// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export type ApiSiteUpdateDeeplinkHook = {
  type: 'updateDeeplinkHook';
  isEnabled: boolean;
};

export type ApiSiteDisconnect = {
  type: 'disconnectSite';
  url: string;
};

export type ApiSiteUpdate =
  | ApiSiteUpdateDeeplinkHook
  | ApiSiteDisconnect;

export type OnApiSiteUpdate = (update: ApiSiteUpdate) => void;
