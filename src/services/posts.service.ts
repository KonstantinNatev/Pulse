import { AxiosError } from 'axios';

import type { PostsResponse, Post, UserStats } from '../types/posts';
import type { ApiError } from '../types/error';

import api from './api';

const handleApiError = (error: unknown, defaultMessage: string) => {
  const err = error as AxiosError<ApiError>;
  return err.response?.data?.message || defaultMessage;
};

export const getPosts = async (limit: number, offset: number): Promise<PostsResponse> => {
  try {
    const response = await api.get<PostsResponse>('/api/posts', {
      params: { limit, offset },
    });
    return response.data;
  } catch (error) {
    throw handleApiError(error, 'Get posts failed');
  }
};

export const createPost = async (content: string): Promise<Post> => {
  try {
    const response = await api.post<Post>('/api/posts', { content });
    return response.data;
  } catch (error) {
    throw handleApiError(error, 'Create post failed');
  }
};

export const likePost = async (postId: number): Promise<void> => {
  try {
    await api.post(`/api/posts/${postId}/like`);
  } catch (error) {
    throw handleApiError(error, 'Like post failed');
  }
};

export const dislikePost = async (postId: number): Promise<void> => {
  try {
    await api.post(`/api/posts/${postId}/dislike`);
  } catch (error) {
    throw handleApiError(error, 'Dislike post failed');
  }
};

export const getUserStats = async (): Promise<UserStats> => {
  try {
    const response = await api.get<UserStats>('/api/posts/me/info');
    return response.data;
  } catch (error) {
    throw handleApiError(error, 'Get stats failed');
  }
};
