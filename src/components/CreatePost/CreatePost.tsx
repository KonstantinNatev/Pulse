import { Button } from '../Button/Button';
import styles from './createPost.module.scss';

export const CreatePost = () => {
  return (
    <div className={styles.createPost}>
      <textarea placeholder="Share something to the community..." />
      <div className={styles.actions}>
        <Button text="Post" variant="primary" />
      </div>
    </div>
  );
};