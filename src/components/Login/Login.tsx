import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowLeft, Eye, UserCircle2 } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import styles from './login.module.scss';
import logo from '../../assets/logo.svg';
import { loginUser } from '../../services/auth.service';
import { useState, type ChangeEvent, type FormEvent } from 'react';

export const Login = () => {
  const navigate = useNavigate();

  // 1. Състояние за формата
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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

      console.log('Login successful');
      navigate('/feed');
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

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

        {error && <p className={styles.errorMessage}>{error}</p>}
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <Mail className={styles.icon} size={20} />
            <input 
              type="email" 
              name="email"
              placeholder="Email" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <Lock className={styles.icon} size={20} />
            <input 
              type="password" 
              name="password"
              placeholder="Password" 
              value={formData.password}
              onChange={handleChange}
              required
            />
            <Eye className={styles.eyeIcon} size={20} />
          </div>

          <div className={styles.actionRow}>
            <Button 
              text={isLoading ? "Logging in..." : "Log in"} 
              variant="primary" 
              type="submit" 
            />
          </div>
        </form>
      </div>
    </div>
  );
};
