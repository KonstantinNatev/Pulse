import { useState, useEffect } from 'react';
import { getPosts } from '../../services/posts.service';
import type { Post } from '../../types/posts';
import { CreatePost } from '../CreatePost/CreatePost';
import { PostCard } from '../PostCard/PostCard';
import { ProfileCard } from '../ProfileCard/ProfileCard';
import styles from './feed.module.scss';

export const Feed = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data.results);
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className={styles.feedLayout}>
      <div className={styles.leftCol}>
        <ProfileCard />
      </div>
      <div className={styles.mainCol}>
        <CreatePost onPostCreated={fetchPosts} />
        {isLoading ? (
          <p>Loading posts...</p>
        ) : (
          posts.map((post: Post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </div>
  );
};