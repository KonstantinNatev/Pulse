import { Link } from 'react-router-dom';
import styles from './welcome.module.scss';
import logo from '../../assets/wave-emoji.svg';
import waveEmoji from '../../assets/wave-emoji.svg';
import { Button } from '../Button/Button';

export const Welcome = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <img src={logo} alt="sharebook" className={styles.logo} />
      </header>

      <div className={styles.welcomeBox}>
        <div className={styles.emojiWrapper}>
          <img src={waveEmoji} alt="Welcome" className={styles.emoji} />
        </div>
        <h1 className={styles.welcomeTitle}>Welcome!</h1>
        
        <div className={styles.buttonGroup}>
          <Link to="/register">
            <Button text={"Register"} />
          </Link>
          <Link to="/login">
            <Button text={"Log in"} variant='secondary' />
          </Link>
        </div>
      </div>
    </div>
  );
};
