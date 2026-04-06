import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Button } from '../Button/Button';
import styles from './createPost.module.scss';
import { createPost } from '../../services/posts.service';
import DOMPurify from 'dompurify';

interface CreatePostProps {
  onPostCreated?: () => void;
}

export const CreatePost = ({ onPostCreated }: CreatePostProps) => {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const changeContentHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handlePostSubmit = async () => {
    // Sanitize from SQL injection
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
    }
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = '0px';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [content]);

  return (
    <div className={styles.createPost}>
      <textarea
        placeholder="Share something to the community..."
        value={content}
        onChange={changeContentHandler}
        disabled={isLoading}
        rows={4}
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
