// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
package me.everything.android.ui.overscroll;

public interface ListenerStubs {

    class OverScrollStateListenerStub implements IOverScrollStateListener {
        @Override
        public void onOverScrollStateChange(IOverScrollDecor decor, int oldState, int newState) {
        }
    }

    class OverScrollUpdateListenerStub implements IOverScrollUpdateListener {
        @Override
        public void onOverScrollUpdate(IOverScrollDecor decor, boolean isTouchActive, int state, float offset, float velocity) {
        }
    }
}
