import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import styles from './notFound.module.scss';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1>404</h1>
        <h2>Oops! Page not found</h2>
        <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
        <Button 
          text="Back to Home" 
          variant="primary" 
          onClick={() => navigate('/feed')} 
        />
      </div>
    </div>
  );
};