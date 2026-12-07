import { useRegisterSW } from 'virtual:pwa-register/react';

import { Button } from '../Button/Button';

import styles from './PWAPrompt.module.scss';

// Registers the service worker and shows a small toast when:
// - the app has been cached and is ready to work offline
// - a new version has been deployed and is waiting to be activated
export const PWAPrompt = () => {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError(error) {
      console.error('Service worker registration failed:', error);
    },
  });

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  if (!offlineReady && !needRefresh) return null;

  return (
    <div className={styles.toast} role="alert">
      <p className={styles.message}>
        {needRefresh ? 'A new version of Pulse is available.' : 'Pulse is ready to work offline.'}
      </p>
      <div className={styles.actions}>
        {needRefresh && <Button text="Update" onClick={() => updateServiceWorker(true)} />}
        <Button text={needRefresh ? 'Later' : 'OK'} variant="secondary" onClick={close} />
      </div>
    </div>
  );
};
