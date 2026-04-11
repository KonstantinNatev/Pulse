import styles from './skeleton.module.scss';

export const PostSkeleton = () => {
  return (
    <div className={styles.postSkeleton}>
      <div className={styles.header}>
        <div className={`${styles.avatar} ${styles.pulse}`}></div>
        <div className={styles.meta}>
          <div className={`${styles.name} ${styles.pulse}`}></div>
          <div className={`${styles.date} ${styles.pulse}`}></div>
        </div>
      </div>
      <div className={`${styles.content} ${styles.pulse}`}></div>
      <div className={`${styles.content} ${styles.short} ${styles.pulse}`}></div>
    </div>
  );
};
