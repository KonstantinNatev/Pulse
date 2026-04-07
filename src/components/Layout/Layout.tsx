import { Outlet, useNavigate } from 'react-router-dom';
import styles from './layout.module.scss';
import topRectangle from '../../assets/top-rectangle.svg';
import bottomRectangle from '../../assets/bottom-rectangle.svg';
import { ChevronDown, LogOut, UserCircle } from 'lucide-react';
import { useContext, useState } from 'react';
import { logout } from '../../services/auth.service';
import { AuthContext } from '../../context/AuthContext';
import { EditProfileModal } from '../EditProfileModal/EditProfileModal';
import logo from '../../assets/logo.svg';
import defaultUserIcon from '../../assets/user-icon.svg';
import { useBreakpoint } from '../../hooks/useBreakpoint';

export const Layout = () => {
  const { user, setUser, isEditModalOpen, setIsEditModalOpen, refreshUser } =
    useContext(AuthContext);

  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  console.log('isMobile', isMobile, breakpoint);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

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
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <img className={styles.logo} src={logo} alt="" onClick={() => navigate('/feed')} />
          {user && (
            <div className={styles.userSection}>
              <div className={styles.profileTrigger} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <ChevronDown size={16} className={isMenuOpen ? styles.rotate : ''} />
                <img
                  src={user?.profile?.avatar || defaultUserIcon}
                  alt="Profile"
                  className={styles.avatar}
                />
              </div>

              {isMenuOpen && (
                <div className={styles.dropdown}>
                  <button
                    onClick={() => {
                      setIsEditModalOpen(true);
                      setIsMenuOpen(false);
                    }}
                  >
                    Edit profile <UserCircle size={16} />
                  </button>
                  <button onClick={handleLogout} className={styles.logoutBtn}>
                    Log out <LogOut size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <img src={topRectangle} alt="" className={styles.topRectangle} />
      <img src={bottomRectangle} alt="" className={styles.bottomRectangle} />

      <main className={styles.mainContent}>
        <div className={styles.innerContainer}>
          <Outlet />
        </div>
      </main>

      <footer className={styles.footer}>
        Copyright 2026 Waracle Ltd. All rights reserved. No part of this site may be reproduced
        without our written permission.
      </footer>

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
