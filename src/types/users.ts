export interface UserProfile {
  jobTitle: string;
  company: string;
  avatar: string | null;
}

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  createdAt: string;
  updatedAt: string;
  profile: UserProfile | null;
}

export interface UpdateUserData {
  first_name?: string;
  last_name?: string;
  jobTitle?: string;
  company?: string;
  avatar?: File | null;
}