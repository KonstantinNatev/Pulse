import styles from './profileCard.module.scss';
import { Pencil } from 'lucide-react';

export const ProfileCard = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.profileInfo}>
        <button className={styles.editBtn}><Pencil size={14} /></button>
        <img src="https://via.placeholder.com/60" alt="Avatar" className={styles.avatar} />
        <h3>Ivaylo Bachvarov</h3>
        <p>Co-Founder, Waracle</p>
      </div>
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <strong>210</strong>
          <span>Received Likes</span>
        </div>
        <div className={styles.statItem}>
          <strong>4</strong>
          <span>Posts</span>
        </div>
      </div>
    </aside>
  );
};