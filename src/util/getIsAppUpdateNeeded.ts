// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const APP_VERSION_REGEX = /^\d+\.\d+(\.\d+)?$/;

export default function getIsAppUpdateNeeded(remoteVersion: string, appVersion: string, isStrict?: boolean) {
  const sanitizedRemoteVersion = remoteVersion.trim();

  if (!APP_VERSION_REGEX.test(sanitizedRemoteVersion)) {
    return false;
  }

  if (isStrict) {
    return sanitizedRemoteVersion.localeCompare(appVersion, undefined, { numeric: true, sensitivity: 'base' }) > 0;
  }

  return sanitizedRemoteVersion !== appVersion;
}
