import styles from './skeleton.module.scss';

export const ProfileSkeleton = () => {
  return (
    <aside className={styles.profileSkeleton}>
      <div className={styles.header}>
        <div className={`${styles.avatar} ${styles.pulse}`}></div>
        <div className={styles.info}>
          <div className={`${styles.line} ${styles.pulse}`}></div>
          <div className={`${styles.line} ${styles.short} ${styles.pulse}`}></div>
        </div>
      </div>
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <div className={`${styles.number} ${styles.pulse}`}></div>
          <div className={`${styles.label} ${styles.pulse}`}></div>
        </div>
        <div className={styles.statItem}>
          <div className={`${styles.number} ${styles.pulse}`}></div>
          <div className={`${styles.label} ${styles.pulse}`}></div>
        </div>
      </div>
    </aside>
  );
};
