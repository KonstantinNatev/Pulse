import { Link } from 'react-router-dom';
import { Mail, Lock,  ArrowLeft, Eye } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import styles from './register.module.scss';
import logo from '../../assets/logo.svg';

export const Register = () => {
  return (
    <div className={styles.registerContainer}>
      <header className={styles.header}>
        <img src={logo} alt="sharebook" className={styles.logo} />
      </header>

      <div className={styles.formWrapper}>
        <Link to="/" className={styles.backButton}>
          <ArrowLeft size={24} />
        </Link>

        <h2 className={styles.title}>Create an account</h2>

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

          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <input type="text" placeholder="First name" />
            </div>
            <div className={styles.inputGroup}>
              <input type="text" placeholder="Last name" />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <input type="text" placeholder="Position" />
          </div>

          <div className={styles.inputGroup}>
            <input type="text" placeholder="Company" />
          </div>

          <div className={styles.actionRow}>
            <Button text="Register" variant="primary" type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
};
