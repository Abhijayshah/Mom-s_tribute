export interface Article {
  id: string;
  title: string;
  excerpt: string;
  fullContent: string;
  authorName: string;
  authorBio: string;
  authorImage: string;
  submissionDate: string;
  category: string;
  tags: string[];
  readingTime: number;
  imageUrl: string;
  featured?: boolean;
  views: number;
  likes: number;
  comments: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Author {
  id: string;
  name: string;
  bio: string;
  image: string;
  socialLinks: {
    instagram?: string;
    twitter?: string;
    facebook?: string;
    linkedin?: string;
  };
}

export interface Comment {
  id: string;
  articleId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  timestamp: string;
  likes: number;
  replies?: Comment[];
}

export interface Newsletter {
  email: string;
  subscribedAt: string;
  isActive: boolean;
}

export interface FilterOptions {
  category?: string;
  tag?: string;
  author?: string;
  sortBy?: 'date' | 'views' | 'likes' | 'comments';
  sortOrder?: 'asc' | 'desc';
}

export interface SearchFilters {
  query: string;
  categories: string[];
  tags: string[];
  dateRange?: {
    start: string;
    end: string;
  };
}

export interface SocialPost {
  id: string;
  platform: 'instagram' | 'twitter' | 'facebook';
  content: string;
  imageUrl?: string;
  likes: number;
  timestamp: string;
  url: string;
}