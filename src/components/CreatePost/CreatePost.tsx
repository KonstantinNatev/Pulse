import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Button } from '../Button/Button';
import styles from './CreatePost.module.scss';
import { createPost } from '../../services/posts.service';
import DOMPurify from 'dompurify';
import { useBreakpoint } from '../../hooks/useBreakpoint';

interface CreatePostProps {
  onPostCreated?: () => void;
  isOpen: boolean;
  onClose: (value: boolean) => void;
}

export const CreatePost = ({ onPostCreated, isOpen, onClose }: CreatePostProps) => {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  const changeContentHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handlePostSubmit = async () => {
    // Sanitize from XSS injection
    const cleanContent = DOMPurify.sanitize(content).trim();

    if (!cleanContent) return;

    setIsLoading(true);
    try {
      await createPost(cleanContent);
      setContent('');

      if (onPostCreated) {
        onPostCreated();
      }
    } catch (error) {
      console.error('Failed to create post:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);

      if (isMobile) {
        onClose(false);
      }
    }
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = '0px';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [content]);

  useEffect(() => {
    // This prevents the mobile-only modal from staying stuck on the screen if the user rotates their device
    // For example Iphone 14 Pro Max
    if (!isMobile && isOpen) {
      onClose(false);
    }
  }, [isMobile, isOpen, onClose]);

  if (isMobile) {
    return isOpen ? (
      <div className={styles.mobileOverlay}>
        <div className={styles.mobileContainer}>
          <div className={styles.mobileHeader}>
            <button className={styles.cancelBtn} onClick={() => onClose(false)}>
              Cancel
            </button>
            <span className={styles.headerTitle}>Create post</span>
            <button
              className={styles.postBtn}
              onClick={handlePostSubmit}
              disabled={isLoading || !content.trim()}
            >
              {isLoading ? '...' : 'Post'}
            </button>
          </div>

          <div className={styles.mobileBody}>
            <textarea
              placeholder="Share something to the community..."
              value={content}
              onChange={changeContentHandler}
              disabled={isLoading}
              ref={textareaRef}
              autoFocus
            />
          </div>
        </div>
      </div>
    ) : (
      <></>
    );
  }

  return (
    <div className={styles.container}>
      <textarea
        placeholder="Share something to the community..."
        value={content}
        onChange={changeContentHandler}
        disabled={isLoading}
        rows={1}
        ref={textareaRef}
      />
      <div className={styles.actions}>
        <Button
          text={isLoading ? 'Posting...' : 'Post'}
          variant="primary"
          onClick={handlePostSubmit}
          disabled={isLoading || !content.trim()}
        />
      </div>
    </div>
  );
};
