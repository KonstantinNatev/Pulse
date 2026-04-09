import styles from './skeleton.module.scss';

export const CreatePostSkeleton = () => {
  return (
    <div className={styles.createPostSkeleton}>
      <div className={styles.container}>
        <div className={`${styles.avatar} ${styles.pulse}`}></div>
        <div className={`${styles.input} ${styles.pulse}`}></div>
      </div>
      <div className={styles.actions}>
        <div className={`${styles.button} ${styles.pulse}`}></div>
      </div>
    </div>
  );
};
