import { useContext, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, LockKeyhole } from 'lucide-react';

import { useBreakpoint } from '../../hooks/useBreakpoint';
import { AppContext } from '../../context/AppContext';
import { loginUser } from '../../services/auth.service';

import { InputField } from '../InputField/InputField';
import { Button } from '../../components/Button/Button';

import styles from './Login.module.scss';
import defaultUserIcon from '../../assets/user-icon.svg';

export const Login = () => {
  const { refreshUser } = useContext(AppContext);
  const navigate = useNavigate();
  const breakpoint = useBreakpoint();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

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

      // Refresh global user context after successful authentication
      await refreshUser();

      console.log('Login successful');
      navigate('/feed');
    } catch (err) {
      setError(err as string);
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
          <InputField
            name="email"
            type="email"
            placeholder="Email"
            icon={User}
            value={formData.email}
            onChange={handleChange}
            error={error ? true : null}
            required
          />

          <InputField
            name="password"
            type="password"
            placeholder="Password"
            icon={LockKeyhole}
            value={formData.password}
            onChange={handleChange}
            error={error ? true : null}
            required
          />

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
