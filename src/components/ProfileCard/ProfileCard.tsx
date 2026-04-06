import { useContext, useEffect, useState } from 'react';
import styles from './profileCard.module.scss';
import { Pencil } from 'lucide-react';
import { getUserStats } from '../../services/posts.service';
import { AuthContext } from '../../context/AuthContext';
import defaultUserIcon from '../../assets/user-icon.svg';

export const ProfileCard = () => {
  const { user, setIsEditModalOpen } = useContext(AuthContext);

  const [postCount, setPostCount] = useState<number>(0);
  const [likeCount, setLikeCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const fetchData = async () => {
    try {
      const statsData = await getUserStats();

      setPostCount(statsData.postCount);
      setLikeCount(statsData.likeCount);
    } catch (error) {
      console.error('Failed to fetch profile data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (isLoading || !user) {
    return <aside className={styles.sidebar}>Loading...</aside>;
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.profileInfo}>
        <button className={styles.editBtn} onClick={() => setIsEditModalOpen(true)}>
          <Pencil size={14} />
        </button>
        <img src={user.profile?.avatar || defaultUserIcon} alt="Avatar" className={styles.avatar} />
        <h3>{`${user.first_name} ${user.last_name}`}</h3>
        <p>
          {user.profile?.jobTitle}
          {user.profile?.company && ` at ${user.profile.company}`}
        </p>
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
