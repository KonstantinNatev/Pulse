import { useState, useEffect, useContext, useCallback } from 'react';

import { AppContext } from '../../context/AppContext';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { getPosts } from '../../services/posts.service';

import type { Post } from '../../types/posts';

import { CreatePost } from '../CreatePost/CreatePost';
import { PostCard } from '../PostCard/PostCard';
import { ProfileCard } from '../ProfileCard/ProfileCard';
import { Button } from '../Button/Button';
import { PostSkeleton } from '../Skeleton/PostSkeleton';
import { CreatePostSkeleton } from '../Skeleton/CreatePostSkeleton';
import { ProfileSkeleton } from '../Skeleton/ProfileSkeleton';

import styles from './Feed.module.scss';
import { useErrorBoundary } from 'react-error-boundary';

const ITEMS_LIMIT = 10;

export const Feed = () => {
  const { refreshUser } = useContext(AppContext);
  const breakpoint = useBreakpoint();
  const { showBoundary } = useErrorBoundary();

  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMoreLoading, setIsMoreLoading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [showCreatePost, setShowCreatePost] = useState<boolean>(false);

  const isMobile = breakpoint === 'xs' || breakpoint === 'sm';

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
      showBoundary(err);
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

  // Wrapped in useCallback to prevent unnecessary re-renders of child components
  // that receive this function as a prop.
  const handleRefresh = useCallback(() => {
    setPage(1);
    fetchPosts(1, false);
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    fetchPosts(1, false);
  }, []);

  // Sync feed with profile updates from other components
  useEffect(() => {
    const handleGlobalRefresh = () => handleRefresh();
    window.addEventListener('profileUpdated', handleGlobalRefresh);
    return () => window.removeEventListener('profileUpdated', handleGlobalRefresh);
  }, [handleRefresh]);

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
