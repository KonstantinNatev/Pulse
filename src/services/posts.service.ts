import type { PostsResponse, Post, UserStats } from "../types/posts";
import axios from "axios";

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/posts`;

export const getPosts = async (limit = 10, offset = 0): Promise<PostsResponse> => {
  try {
    const response = await axios.get<PostsResponse>(BASE_URL, {
      params: { limit, offset },
      withCredentials: true
    });
    return response.data;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Failed to fetch posts';
  }
};

export const createPost = async (content: string): Promise<Post> => {
  try {
    const response = await axios.post<Post>(BASE_URL, { content }, { withCredentials: true });
    return response.data;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Failed to create post';
  }
};

export const likePost = async (postId: number): Promise<void> => {
  try {
    await axios.post(`${BASE_URL}/${postId}/like`, {},  { withCredentials: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Failed to like post';
  }
};

export const dislikePost = async (postId: number): Promise<void> => {
  try {
    await axios.post(`${BASE_URL}/${postId}/dislike`, {},  { withCredentials: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Failed to dislike post';
  }
};

export const getUserStats = async (): Promise<UserStats> => {
  try {
    const response = await axios.get<UserStats>(`${BASE_URL}/me/info`, { withCredentials: true });
    return response.data;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw error.response?.data?.message || 'Failed to fetch user stats';
  }
};