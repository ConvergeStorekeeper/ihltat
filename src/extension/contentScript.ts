// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import '../api/providers/extension/pageContentProxy';

(function injectScript() {
  const scriptTag = document.createElement('script');
  scriptTag.async = true;
  scriptTag.src = chrome.runtime.getURL('/extensionPageScript.js');

  const container = document.head || document.documentElement;
  container.appendChild(scriptTag);

  scriptTag.remove();
}());
