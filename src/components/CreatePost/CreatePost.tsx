import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent } from 'react';
import DOMPurify from 'dompurify';
import { useErrorBoundary } from 'react-error-boundary';

import { createPost } from '../../services/posts.service';
import { useBreakpoint } from '../../hooks/useBreakpoint';

import { Button } from '../Button/Button';

import styles from './CreatePost.module.scss';

interface CreatePostProps {
  onPostCreated?: () => void;
  isOpen: boolean;
  onClose: (value: boolean) => void;
}

export const CreatePost = ({ onPostCreated, isOpen, onClose }: CreatePostProps) => {
  const breakpoint = useBreakpoint();
  const { showBoundary } = useErrorBoundary();

  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  const changeContentHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handlePostSubmit = async () => {
    // Sanitize input to prevent XSS attacks before processing.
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
      showBoundary(error);
    } finally {
      setIsLoading(false);

      if (isMobile) {
        onClose(false);
      }
    }
  };

  // Dynamically adjusts textarea height based on content to ensure all text is visible
  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [content]);

  useEffect(() => {
    // Ensures the mobile-only modal is cleared if the user
    // Resizes the browser to a desktop resolution, preventing UI inconsistencies.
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
