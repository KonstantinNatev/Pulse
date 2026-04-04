import { CreatePost } from '../CreatePost/CreatePost';
import { PostCard } from '../PostCard/PostCard';
import { ProfileCard } from '../ProfileCard/ProfileCard';
import styles from './feed.module.scss';

export const Feed = () => {
  return (
    <div className={styles.feedLayout}>
      <div className={styles.leftCol}>
        <ProfileCard />
      </div>
      <div className={styles.mainCol}>
        <CreatePost />
        <PostCard />
        <PostCard />
      </div>
    </div>
  );
};