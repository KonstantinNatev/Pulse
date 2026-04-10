import { useContext, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, LockKeyhole } from 'lucide-react';

import { registerUser } from '../../services/auth.service';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { AppContext } from '../../context/AppContext';

import { Button } from '../../components/Button/Button';
import { InputField } from '../InputField/InputField';

import styles from './Register.module.scss';

export const Register = () => {
  const { refreshUser } = useContext(AppContext);
  const navigate = useNavigate();
  const breakpoint = useBreakpoint();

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

      // Synchronize global user state before redirecting
      await refreshUser();

      navigate('/feed');
    } catch (err) {
      setError(err as string);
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

        <form className={styles.form} onSubmit={handleSubmit}>
          <InputField
            name="email"
            type="email"
            placeholder="Email"
            icon={User}
            value={formData.email}
            onChange={handleChange}
            error={error ? error : null}
            required
          />

          <InputField
            name="password"
            type="password"
            placeholder="Password"
            icon={LockKeyhole}
            value={formData.password}
            onChange={handleChange}
            required
          />

          <div className={styles.row}>
            <InputField
              name="first_name"
              type="text"
              placeholder="First name"
              value={formData.first_name}
              onChange={handleChange}
              required
            />

            <InputField
              name="last_name"
              type="text"
              placeholder="Last name"
              value={formData.last_name}
              onChange={handleChange}
              required
            />
          </div>

          <InputField
            name="jobTitle"
            type="text"
            placeholder="Position"
            value={formData.jobTitle}
            onChange={handleChange}
            required
          />

          <InputField
            name="company"
            type="text"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            required
          />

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
