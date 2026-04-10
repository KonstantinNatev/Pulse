import { useContext, useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp } from 'lucide-react';

import { dislikePost, likePost } from '../../services/posts.service';
import { AppContext } from '../../context/AppContext';
import { useBreakpoint } from '../../hooks/useBreakpoint';

import type { Post } from '../../types/posts';

import styles from './PostCard.module.scss';
import defaultUserIcon from '../../assets/user-icon.svg';

interface PostCardProps {
  post: Post;
}

const getRelativeTime = (dateString: string) => {
  try {
    const date = new Date(dateString);
    return formatDistanceToNow(date, { addSuffix: true })
      .replace('about ', '')
      .replace('less than a minute ago', 'just now');
  } catch (error) {
    console.error(error);
    return dateString;
  }
};

const CONTENT_LIMIT = 150;

export const PostCard = ({ post }: PostCardProps) => {
  const { refreshUser } = useContext(AppContext);
  const breakpoint = useBreakpoint();

  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [isExpanded, setIsExpanded] = useState(false);

  const isLongText = post.content.length > CONTENT_LIMIT;
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  const handleLikeClick = async () => {
    // Save previous state in case of failure in catch clause
    const previousLiked = isLiked;
    const previousCount = likesCount;

    setIsLiked(!isLiked);
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));

    try {
      if (previousLiked) {
        await dislikePost(post.id);
      } else {
        await likePost(post.id);
      }
      // Refresh global user data if likes affect user profile stats
      await refreshUser();
    } catch (error) {
      setIsLiked(previousLiked);
      setLikesCount(previousCount);
      console.error('Like action failed:', error);
    }
  };

  return (
    <div className={`${styles.card} ${isMobile ? styles.mobile : ''}`}>
      {/* Header section */}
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

      {/* Body section */}
      <div className={styles.body}>
        <p className={`${styles.content} ${isExpanded ? styles.expanded : ''}`}>{post.content}</p>

        {isLongText && (
          <div className={styles.seeMoreContainer}>
            <button
              type="button"
              className={styles.seeMore}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'show less' : 'see more'}
            </button>
          </div>
        )}
      </div>

      {/* Like action section */}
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
