export interface PostAuthor {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  profile: {
    jobTitle: string;
    company: string;
    avatar: string | null;
  } | null;
}

export interface Post {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  authorId: number;
  author: PostAuthor;
  likesCount: number;
  isLiked: boolean;
}

export interface PaginationData {
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface PostsResponse {
  results: Post[];
  pagination: PaginationData;
}

export interface UserStats {
  postCount: number;
  likeCount: number;
}
