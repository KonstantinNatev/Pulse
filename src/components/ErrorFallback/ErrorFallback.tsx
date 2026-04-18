import type { FallbackProps } from 'react-error-boundary';
import styles from './ErrorFallback.module.scss';

export const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>System Error</h2>
        <div className={styles.errorText}>{errorMessage}</div>
        <button onClick={resetErrorBoundary} className={styles.retryBtn}>
          Try Again
        </button>
      </div>
    </div>
  );
};
