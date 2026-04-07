import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, User, LockKeyhole } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import styles from './register.module.scss';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { registerUser } from '../../services/auth.service';
import { useBreakpoint } from '../../hooks/useBreakpoint';

export const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    jobTitle: '',
    company: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const breakpoint = useBreakpoint();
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
      const response = await registerUser(formData);
      console.log('Registration successful:', response.message);

      navigate('/feed');
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${styles.registerContainer} ${isMobile ? styles.mobile : ''}`}>
      <Link to="/" className={styles.backButton}>
        <ArrowLeft size={42} />
      </Link>
      <div className={styles.formWrapper}>
        <h2 className={styles.title}>Create an account</h2>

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
            />
          </div>

          <div className={styles.inputGroup}>
            <LockKeyhole className={styles.icon} size={20} strokeWidth={2} />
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

          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                name="first_name"
                placeholder="First name"
                value={formData.first_name}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <input
                type="text"
                name="last_name"
                placeholder="Last name"
                value={formData.last_name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <input
              type="text"
              name="jobTitle"
              placeholder="Position"
              value={formData.jobTitle}
              onChange={handleChange}
              className={styles.withoutIcon}
            />
          </div>

          <div className={styles.inputGroup}>
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={handleChange}
              className={styles.withoutIcon}
            />
          </div>

          <div className={styles.actionRow}>
            <Button
              text={isLoading ? 'Registering...' : 'Register'}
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
