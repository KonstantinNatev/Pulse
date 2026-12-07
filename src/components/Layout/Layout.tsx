import { useContext, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { ChevronDown, Download, LogOut, MoreHorizontal, UserCircle, WifiOff } from 'lucide-react';
import { ErrorBoundary } from 'react-error-boundary';

import { AppContext } from '../../context/AppContext';
import { logout } from '../../services/auth.service';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';

import { EditProfileModal } from '../EditProfileModal/EditProfileModal';
import { ErrorFallback } from '../ErrorFallback/ErrorFallback';

import styles from './Layout.module.scss';
import defaultUserIcon from '../../assets/user-icon.svg';
import logoMark from '../../assets/logo-mark.svg';
import topRectangle from '../../assets/top-rectangle.svg';
import bottomRectangle from '../../assets/bottom-rectangle.svg';

export const Layout = () => {
  const { user, setUser, isEditModalOpen, setIsEditModalOpen, refreshUser } =
    useContext(AppContext);
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const isOnline = useOnlineStatus();
  const { canInstall, promptInstall } = useInstallPrompt();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  const handleLogout = () => {
    try {
      logout();
      setUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsMenuOpen(false);
    }
  };

  return (
    <div className={`${styles.wrapper} ${isMobile ? styles.mobile : ''}`}>
      {/* Responsive header and user menu trigger */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          {isMobile && <div className={styles.placeholder} />}

          <button type="button" className={styles.logo} onClick={() => navigate('/feed')}>
            <img className={styles.logoMark} src={logoMark} alt="" />
            <span className={styles.logoText}>pulse</span>
          </button>

          {user && (
            <div className={styles.userSection}>
              {isMobile ? (
                <MoreHorizontal size={24} onClick={() => setIsMenuOpen(!isMenuOpen)} />
              ) : (
                <div className={styles.profileTrigger} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  <ChevronDown size={16} className={isMenuOpen ? styles.rotate : ''} />
                  <img
                    src={user?.profile?.avatar || defaultUserIcon}
                    alt="Profile"
                    className={styles.avatar}
                  />
                </div>
              )}

              {isMenuOpen && (
                <div className={styles.mobileOverlay}>
                  <div className={styles.dropdown}>
                    <button
                      onClick={() => {
                        setIsEditModalOpen(true);
                        setIsMenuOpen(false);
                      }}
                    >
                      <span>Edit profile</span>
                      <UserCircle size={18} />
                    </button>
                    {canInstall && (
                      <button
                        onClick={() => {
                          promptInstall();
                          setIsMenuOpen(false);
                        }}
                      >
                        <span>Install app</span>
                        <Download size={18} />
                      </button>
                    )}
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                      <span>Log out</span>
                      <LogOut size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Shown while the device is offline (PWA serves cached data) */}
      {!isOnline && (
        <div className={styles.offlineBanner} role="status">
          <WifiOff size={16} />
          <span>You are offline – showing cached content.</span>
        </div>
      )}

      <img src={topRectangle} alt="" className={styles.topRectangle} />
      <img src={bottomRectangle} alt="" className={styles.bottomRectangle} />

      {/* Main content area using Outlet for nested routing */}
      <main className={styles.mainContent}>
        <div className={styles.innerContainer}>
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Outlet />
            {/* Global Edit Profile Modal controlled via AppContext */}
            {isEditModalOpen && user && (
              <EditProfileModal
                user={user}
                onClose={() => setIsEditModalOpen(false)}
                onUpdate={refreshUser}
              />
            )}
          </ErrorBoundary>
        </div>
      </main>

      <footer className={styles.footer}>
        © 2026 Pulse. Share what you are working on with your network.
      </footer>
    </div>
  );
};
