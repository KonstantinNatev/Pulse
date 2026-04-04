import styles from './postCard.module.scss';
import { ThumbsUp } from 'lucide-react';

export const PostCard = () => {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <img src="https://via.placeholder.com/40" alt="User" />
        <div className={styles.meta}>
          <h4>Daniel Goshev</h4>
          <p>Software Developer, Waracle <span>• 20 minutes ago</span></p>
        </div>
      </div>
      <div className={styles.body}>
        <p>Despite our total project numbers only increasing by 2% compared to last month...</p>
        <button className={styles.seeMore}>...see more</button>
      </div>
      <div className={styles.footer}>
        <div className={styles.likes}>
          <ThumbsUp size={16} />
          <span>4</span>
        </div>
      </div>
    </article>
  );
};  