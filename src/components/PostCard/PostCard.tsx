import { useContext, useState } from 'react';
import { dislikePost, likePost } from '../../services/posts.service';
import type { Post } from '../../types/posts';
import styles from './postCard.module.scss';
import { ThumbsUp } from 'lucide-react';
import defaultUserIcon from '../../assets/user-icon.svg';
import { formatDistanceToNow } from 'date-fns';
import { AuthContext } from '../../context/AuthContext';
import { useBreakpoint } from '../../hooks/useBreakpoint';

interface PostCardProps {
  post: Post;
}

export const PostCard = ({ post }: PostCardProps) => {
  const { refreshUser } = useContext(AuthContext);
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [isExpanded, setIsExpanded] = useState(false);

  const limit = 150;
  const isLongText = post.content.length > limit;

  const handleLikeClick = async () => {
    try {
      if (isLiked) {
        await dislikePost(post.id);
        setLikesCount((prev) => prev - 1);
        setIsLiked(false);
      } else {
        await likePost(post.id);
        setLikesCount((prev) => prev + 1);
        setIsLiked(true);
      }

      await refreshUser();
    } catch (error) {
      console.error('Action failed:', error);
    }
  };

  const getRelativeTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true })
        .replace('about ', '')
        .replace('less than a minute ago', 'just now');
    } catch (error) {
      console.error('Revalidate time failed:', error);
      return dateString;
    }
  };

  return (
    <div className={`${styles.card} ${isMobile ? styles.mobile : ''}`}>
      <div className={styles.header}>
        <div className={styles.userContainer}>
          <img
            src={post.author.profile?.avatar || defaultUserIcon}
            alt="User"
            className={styles.avatar}
          />
          <div className={styles.meta}>
            <h4>{`${post.author.first_name} ${post.author.last_name}`}</h4>
            <p>
              {post.author.profile?.jobTitle}
              {post.author.profile?.company && `, ${post.author.profile.company}`}
            </p>
          </div>
        </div>
        <span className={styles.date}>{getRelativeTime(post.createdAt)}</span>
      </div>

      <div className={styles.body}>
        <p className={`${styles.content} ${isExpanded ? styles.expanded : ''}`}>{post.content}</p>

        {isLongText && (
          <div className={styles.seeMoreContainer}>
            <button className={styles.seeMore} onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? 'show less' : 'see more'}
            </button>
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div
          className={`${styles.likes} ${isLiked ? styles.active : ''}`}
          onClick={handleLikeClick}
        >
          <div className={`${styles.iconCircle} ${isLiked ? styles.activeIcon : ''}`}>
            <ThumbsUp size={12} fill={isLiked ? '#fff' : 'none'} />
          </div>
          <span className={styles.count}>{likesCount}</span>
        </div>
      </div>
    </div>
  );
};
