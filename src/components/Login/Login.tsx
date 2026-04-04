import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowLeft, Eye, UserCircle2 } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import styles from './login.module.scss';
import logo from '../../assets/logo.svg';

export const Login = () => {
  return (
    <div className={styles.loginContainer}>
      <header className={styles.header}>
        <img src={logo} alt="sharebook" className={styles.logo} />
      </header>

      <div className={styles.formWrapper}>
        <Link to="/" className={styles.backButton}>
          <ArrowLeft size={24} />
        </Link>

        <div className={styles.welcomeSection}>
          <div className={styles.avatarIcon}>
            <UserCircle2 size={100} strokeWidth={1} color="#666" />
          </div>
          <h2 className={styles.title}>Welcome back!</h2>
        </div>

        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <div className={styles.inputGroup}>
            <Mail className={styles.icon} size={20} />
            <input type="email" placeholder="Email" />
          </div>

          <div className={styles.inputGroup}>
            <Lock className={styles.icon} size={20} />
            <input type="password" placeholder="Password" />
            <Eye className={styles.eyeIcon} size={20} />
          </div>

          <div className={styles.actionRow}>
            <Button text="Log in" variant="primary" type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
};
