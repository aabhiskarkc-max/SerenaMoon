
export enum AccessLevel {
  FREE = 'FREE',
  SUBSCRIBER = 'SUBSCRIBER',
  PAID = 'PAID'
}

export interface Post {
  id: string;
  title: string;
  type: 'image' | 'video' | 'text';
  contentUrl?: string;
  thumbnailUrl: string;
  description: string;
  access: AccessLevel;
  price?: number;
  date: string;
}

export interface Ebook {
  id: string;
  title: string;
  coverUrl: string;
  pages: string[];
  description: string;
  access: AccessLevel;
  price?: number;
}

export interface User {
  id: string;
  username: string;
  isSubscriber: boolean;
  purchasedItems: string[];
}
