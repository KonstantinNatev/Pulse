import type { PostsResponse, Post, UserStats } from '../types/posts';
import axios, { AxiosError } from 'axios';
import type { ApiError } from './error';

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/posts`;

export const getPosts = async (limit: number, offset: number): Promise<PostsResponse> => {
  try {
    const response = await axios.get<PostsResponse>(BASE_URL, {
      params: { limit, offset },
      withCredentials: true,
    });
    return response.data;
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Get posts failed';
  }
};

export const createPost = async (content: string): Promise<Post> => {
  try {
    const response = await axios.post<Post>(BASE_URL, { content }, { withCredentials: true });
    return response.data;
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Create post failed';
  }
};

export const likePost = async (postId: number): Promise<void> => {
  try {
    await axios.post(`${BASE_URL}/${postId}/like`, {}, { withCredentials: true });
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Like post failed';
  }
};

export const dislikePost = async (postId: number): Promise<void> => {
  try {
    await axios.post(`${BASE_URL}/${postId}/dislike`, {}, { withCredentials: true });
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Dislike post failed';
  }
};

export const getUserStats = async (): Promise<UserStats> => {
  try {
    const response = await axios.get<UserStats>(`${BASE_URL}/me/info`, { withCredentials: true });
    return response.data;
  } catch (error: unknown) {
    const err = error as AxiosError<ApiError>;
    throw err.response?.data?.message || 'Get stats failed';
  }
};
