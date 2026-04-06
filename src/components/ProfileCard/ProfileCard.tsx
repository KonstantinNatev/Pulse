import { useContext } from 'react';
import styles from './profileCard.module.scss';
import { PencilLine } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import defaultUserIcon from '../../assets/user-icon.svg';

export const ProfileCard = () => {
  const { user, setIsEditModalOpen, stats } = useContext(AuthContext);

  if (!user) {
    return <aside className={`${styles.sidebar} ${styles.loading}`}>Loading...</aside>;
  }

  return (
    <aside className={styles.sidebar}>
      <button
        className={styles.editBtn}
        onClick={() => setIsEditModalOpen(true)}
        title="Edit Profile"
      >
        <PencilLine size={14} fill="#c4c4c4" />
      </button>

      <div className={styles.profileInfo}>
        <div className={styles.avatarWrapper}>
          <img
            src={user.profile?.avatar || defaultUserIcon}
            alt="Profile Avatar"
            className={styles.avatar}
          />
        </div>

        <div className={styles.contentContainer}>
          <h3>{`${user.first_name} ${user.last_name}`}</h3>
          <p>
            {user.profile?.jobTitle || 'No title set'}
            {user.profile?.company && `, ${user.profile.company}`}
          </p>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statItem}>
          <strong className={styles.statNumber}>{stats.likeCount}</strong>
          <span className={styles.statLabel}>Received Likes</span>
        </div>
        <div className={styles.statItem}>
          <strong className={styles.statNumber}>{stats.postCount}</strong>
          <span className={styles.statLabel}>Posts</span>
        </div>
      </div>
    </aside>
  );
};
