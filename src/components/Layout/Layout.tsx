import { Outlet } from 'react-router-dom';
import styles from './layout.module.scss';
import topRectangle from '../../assets/top-rectangle.svg'
import bottomRectangle from '../../assets/bottom-rectangle.svg';

export const Layout = () => {
  return (
    <div className={styles.wrapper}>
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
