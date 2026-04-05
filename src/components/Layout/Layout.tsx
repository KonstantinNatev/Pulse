import { Outlet, useNavigate } from 'react-router-dom';
import styles from './layout.module.scss';
import topRectangle from '../../assets/top-rectangle.svg'
import bottomRectangle from '../../assets/bottom-rectangle.svg';
import { ChevronDown, LogOut, UserCircle } from 'lucide-react';
import { useState } from 'react';
import { logout } from '../../services/auth.service';

export const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const token = localStorage.getItem("token");

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logo} onClick={() => navigate('/feed')}>
            <span className={styles.orangeText}>share</span>book
          </div>
          {token && (
            <div className={styles.userSection}>
              <div 
                className={styles.profileTrigger} 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <ChevronDown size={16} className={isMenuOpen ? styles.rotate : ''} />
                <img 
                  src={"https://via.placeholder.com/32"} 
                  alt="Profile" 
                  className={styles.avatar} 
                />
              </div>

              {isMenuOpen && (
                <div className={styles.dropdown}>
                  <button onClick={() => { navigate('/profile'); setIsMenuOpen(false); }}>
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
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Copyright 2026 Waracle Ltd. All rights reserved. No part of this site may be reproduced without our written permission.
      </footer>
    </div>
  );
};
