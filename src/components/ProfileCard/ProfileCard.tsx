import { useEffect, useState } from 'react';
import styles from './profileCard.module.scss';
import { Pencil } from 'lucide-react';
import { getUserStats } from '../../services/posts.service';

export const ProfileCard = () => {
  const [postCount, setPostCount] = useState<number>(0);
  const [likeCount, setLikeCount] = useState<number>(0);
  useEffect(() => {
    const fetchStats = async () => {
      const data = await getUserStats();
      console.log("data", data);
      
      setPostCount(data.postCount);
      setLikeCount(data.likeCount);
    }

    fetchStats();
  }, [])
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
          <strong>{likeCount}</strong>
          <span>Received Likes</span>
        </div>
        <div className={styles.statItem}>
          <strong>{postCount}</strong>
          <span>Posts</span>
        </div>
      </div>
    </aside>
  );
};