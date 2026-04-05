import { useState, type ChangeEvent } from 'react';
import { Button } from '../Button/Button';
import styles from './createPost.module.scss';
import { createPost } from '../../services/posts.service';

interface CreatePostProps {
  onPostCreated?: () => void;
}

export const CreatePost = ({ onPostCreated }: CreatePostProps) => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const changeContentHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handlePostSubmit = async () => {
    if (!content.trim()) return;

    setIsLoading(true);
    try {
      await createPost(content);
      setContent("");
      
      if (onPostCreated) {
        onPostCreated();
      }
    } catch (error) {
      console.error("Failed to create post:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
   <div className={styles.createPost}>
      <textarea 
        placeholder="Share something to the community..." 
        value={content}
        onChange={changeContentHandler}
        disabled={isLoading}
      />
      <div className={styles.actions}>
        <Button 
          text={isLoading ? "Posting..." : "Post"} 
          variant="primary" 
          onClick={handlePostSubmit}
          disabled={isLoading || !content.trim()}
        />
      </div>
    </div>
  );
};