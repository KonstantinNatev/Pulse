import { Link } from 'react-router-dom';

import { useBreakpoint } from '../../hooks/useBreakpoint';

import { Button } from '../Button/Button';

import styles from './Welcome.module.scss';
import waveEmoji from '../../assets/wave-emoji.svg';

export const Welcome = () => {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  return (
    <div className={`${styles.container} ${isMobile ? styles.mobile : ''}`}>
      <div className={styles.welcomeBox}>
        <div className={styles.emojiWrapper}>
          <img src={waveEmoji} alt="Welcome" className={styles.emoji} />
        </div>
        <h1 className={styles.welcomeTitle}>Welcome!</h1>

        <div className={styles.buttonGroup}>
          <Link to="/register">
            <Button text={'Register'} classes={styles.button} />
          </Link>
          <Link to="/login">
            <Button text={'Log in'} variant="secondary" classes={styles.button} />
          </Link>
        </div>
      </div>
    </div>
  );
};
