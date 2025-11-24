export type CommentStatus = 'pending' | 'approved' | 'rejected';

export interface Comment {
  id: string;
  author: string;
  content: string;
  status: CommentStatus;
  createdAt: number;
  likes: number;
}

export interface AdminStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}