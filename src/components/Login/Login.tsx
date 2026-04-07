import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, User, LockKeyhole } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import styles from './login.module.scss';
import { loginUser } from '../../services/auth.service';
import { useContext, useState, type ChangeEvent, type FormEvent } from 'react';
import defaultUserIcon from '../../assets/user-icon.svg';
import { AuthContext } from '../../context/AuthContext';
import { useBreakpoint } from '../../hooks/useBreakpoint';

export const Login = () => {
  const { refreshUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await loginUser(formData);

      if (response.token) {
        localStorage.setItem('token', response.token);
      }

      await refreshUser();

      console.log('Login successful');
      navigate('/feed');
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${styles.loginContainer} ${isMobile ? styles.mobile : ''}`}>
      <Link to="/" className={styles.backButton}>
        <ArrowLeft size={42} />
      </Link>
      <div className={styles.formWrapper}>
        <div className={styles.welcomeSection}>
          <div className={styles.avatarIcon}>
            <img src={defaultUserIcon} alt="user-icon" className={styles.icon} />
          </div>
          <h2 className={styles.title}>Welcome back!</h2>
        </div>

        {error && <p className={styles.errorMessage}>{error}</p>}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <User className={styles.icon} size={20} strokeWidth={2} />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className={error ? styles.error : ''}
            />
          </div>

          <div className={styles.inputGroup}>
            <LockKeyhole
              className={styles.icon}
              size={20}
              strokeWidth={2}
              fill={error ? '#FF0000' : ''}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className={error ? styles.error : ''}
            />
            <Eye className={styles.eyeIcon} size={20} />
          </div>

          <div className={styles.actionRow}>
            <Button
              text={isLoading ? 'Logging in...' : 'Log in'}
              variant="primary"
              type="submit"
              classes={styles.button}
            />
          </div>
        </form>
      </div>
    </div>
  );
};
