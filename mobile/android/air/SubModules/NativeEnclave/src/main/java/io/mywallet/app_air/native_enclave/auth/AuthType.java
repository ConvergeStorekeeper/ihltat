// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
package io.mywallet.app_air.native_enclave.auth;

public enum AuthType {
    PASSCODE("passcode"),
    BIOMETRIC("biometric");

    public final String key;

    AuthType(String key) {
        this.key = key;
    }
}
