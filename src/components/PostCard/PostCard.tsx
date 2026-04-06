import { useState } from 'react';
import { dislikePost, likePost } from '../../services/posts.service';
import type { Post } from '../../types/posts';
import styles from './postCard.module.scss';
import { ThumbsUp } from 'lucide-react';
import defaultUserIcon from '../../assets/user-icon.svg';

interface PostCardProps {
  post: Post;
}

export const PostCard = ({ post }: PostCardProps) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likesCount);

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
    } catch (error) {
      console.error('Action failed:', error);
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <img src={post.author.profile?.avatar || defaultUserIcon} alt="User" />
        <div className={styles.meta}>
          <h4>{`${post.author.first_name} ${post.author.last_name}`}</h4>
          <p>
            {post.author.profile?.jobTitle}, {post.author.profile?.company}
            <span> • {post.createdAt}</span>
          </p>
        </div>
      </div>
      <div className={styles.body}>
        <p>{post.content}</p>
      </div>
      <div className={styles.footer}>
        <div
          className={`${styles.likes} ${isLiked ? styles.active : ''}`}
          onClick={handleLikeClick}
          style={{ cursor: 'pointer' }}
        >
          <ThumbsUp size={16} fill={isLiked ? 'currentColor' : 'none'} />
          <span>{likesCount}</span>
        </div>
      </div>
    </article>
  );
};
