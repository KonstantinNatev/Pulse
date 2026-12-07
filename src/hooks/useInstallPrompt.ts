import { useEffect, useState } from 'react';

// `beforeinstallprompt` is not part of the standard DOM typings yet
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const isRunningStandalone = () => window.matchMedia('(display-mode: standalone)').matches;

// Captures the browser's install prompt (Chrome / Edge / Android) so the app can
// show its own "Install app" button. Returns `canInstall: false` when the browser
// does not support it (e.g. Safari) or the app is already installed.
export const useInstallPrompt = () => {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handleBeforeInstall = (event: Event) => {
      event.preventDefault(); // stop the default mini-infobar
      setInstallEvent(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => setInstallEvent(null);

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const promptInstall = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    // The event can only be used once
    setInstallEvent(null);
  };

  return { canInstall: !!installEvent && !isRunningStandalone(), promptInstall };
};
