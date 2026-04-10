import { useContext, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, MoreHorizontal, UserCircle } from 'lucide-react';

import { AppContext } from '../../context/AppContext';
import { logout } from '../../services/auth.service';
import { useBreakpoint } from '../../hooks/useBreakpoint';

import { EditProfileModal } from '../EditProfileModal/EditProfileModal';

import styles from './Layout.module.scss';
import defaultUserIcon from '../../assets/user-icon.svg';
import logo from '../../assets/logo.svg';
import topRectangle from '../../assets/top-rectangle.svg';
import bottomRectangle from '../../assets/bottom-rectangle.svg';

export const Layout = () => {
  const { user, setUser, isEditModalOpen, setIsEditModalOpen, refreshUser } =
    useContext(AppContext);
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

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

          <img
            className={styles.logo}
            src={logo}
            alt="Sharebook"
            onClick={() => navigate('/feed')}
          />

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

      <img src={topRectangle} alt="" className={styles.topRectangle} />
      <img src={bottomRectangle} alt="" className={styles.bottomRectangle} />

      {/* Main content area using Outlet for nested routing */}
      <main className={styles.mainContent}>
        <div className={styles.innerContainer}>
          <Outlet />
        </div>
      </main>

      <footer className={styles.footer}>
        Copyright 2026 Waracle Ltd. All rights reserved. No part of this site may be reproduced
        without our written permission.
      </footer>

      {/* Global Edit Profile Modal controlled via AppContext */}
      {isEditModalOpen && user && (
        <EditProfileModal
          user={user}
          onClose={() => setIsEditModalOpen(false)}
          onUpdate={refreshUser}
        />
      )}
    </div>
  );
};
