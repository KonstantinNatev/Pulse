import { useState, useEffect, useContext } from 'react';
import { getPosts } from '../../services/posts.service';
import type { Post } from '../../types/posts';
import { CreatePost } from '../CreatePost/CreatePost';
import { PostCard } from '../PostCard/PostCard';
import { ProfileCard } from '../ProfileCard/ProfileCard';
import styles from './Feed.module.scss';
import { Button } from '../Button/Button';
import { AppContext } from '../../context/AppContext';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { PostSkeleton } from '../Skeleton/PostSkeleton';
import { CreatePostSkeleton } from '../Skeleton/CreatePostSkeleton';
import { ProfileSkeleton } from '../Skeleton/ProfileSkeleton';

export const Feed = () => {
  const { refreshUser } = useContext(AppContext);
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMoreLoading, setIsMoreLoading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [showCreatePost, setShowCreatePost] = useState<boolean>(false);
  const ITEMS_LIMIT = 10;

  const fetchPosts = async (targetPage: number, append: boolean) => {
    try {
      const offset = (targetPage - 1) * ITEMS_LIMIT;
      const data = await getPosts(ITEMS_LIMIT, offset);

      if (append) {
        setPosts((prev) => [...prev, ...data.results]);
      } else {
        setPosts(data.results);
      }

      setHasMore(data.pagination.hasMore);
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setIsLoading(false);
      setIsMoreLoading(false);
    }
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPosts(nextPage, true);
  };

  const handleRefresh = () => {
    setPage(1);
    fetchPosts(1, false);
    refreshUser();
  };

  useEffect(() => {
    fetchPosts(1, false);
  }, []);

  useEffect(() => {
    const handleGlobalRefresh = () => {
      console.log('Profile update detected, refreshing feed...');
      handleRefresh(); // Извикваме твоята функция за презареждане
    };

    // Абонираме се за събитието
    window.addEventListener('profileUpdated', handleGlobalRefresh);

    // Важно: премахваме слушателя, когато компонентът се унищожи
    return () => {
      window.removeEventListener('profileUpdated', handleGlobalRefresh);
    };
  }, []); // Празен масив, за да се закачи само веднъж при зареждане

  return (
    <div className={`${styles.feedLayout} ${isMobile ? styles.mobile : ''}`}>
      {!isMobile && (
        <div className={styles.leftCol}>{isLoading ? <ProfileSkeleton /> : <ProfileCard />}</div>
      )}

      <div className={styles.mainCol}>
        {isLoading && !isMobile ? (
          <CreatePostSkeleton />
        ) : (
          <CreatePost
            onPostCreated={handleRefresh}
            isOpen={showCreatePost}
            onClose={() => setShowCreatePost(false)}
          />
        )}
        <div className={styles.postsContainer}>
          {isLoading
            ? [...Array(5)].map((_, index) => <PostSkeleton key={index} />)
            : posts.map((post: Post) => <PostCard key={post.id} post={post} />)}
        </div>
        {!isLoading && hasMore && (
          <Button
            text={isMoreLoading ? 'Loading...' : 'Load more'}
            variant="primary"
            onClick={handleLoadMore}
            classes={styles.loadMoreBtn}
          />
        )}

        {isMobile && (
          <button className={styles.fab} onClick={() => setShowCreatePost(true)}>
            +
          </button>
        )}
      </div>
    </div>
  );
};
