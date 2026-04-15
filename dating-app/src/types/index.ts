export interface User {
  id: string;
  name: string;
  avatar: string;
  age: number;
  gender: 'male' | 'female';
  location: string;
  occupation: string;
  education: string;
  height: number;
  income: string;
  bio: string;
  photos: string[];
  tags: string[];
  isVip: boolean;
  isVerified: boolean;
  lastActive: string;
}

export interface Profile extends User {
  expectations: string;
  hobbies: string[];
  personality: string[];
  photos: string[];
}

export interface Match {
  id: string;
  userId: string;
  targetUserId: string;
  status: 'pending' | 'matched' | 'rejected';
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: 'text' | 'image' | 'voice';
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participant: User;
  lastMessage: Message;
  unreadCount: number;
  updatedAt: string;
}

export interface DateInvitation {
  id: string;
  senderId: string;
  receiverId: string;
  type: 'coffee' | 'dinner' | 'movie' | 'walk' | 'other';
  date: string;
  time: string;
  location: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'like' | 'match' | 'message' | 'invitation' | 'system';
  title: string;
  content: string;
  isRead: boolean;
  createdAt: string;
  data?: any;
}

export type TabType = 'square' | 'matches' | 'messages' | 'profile';

export interface FilterOptions {
  ageRange: [number, number];
  location: string;
  education: string[];
  income: string[];
  heightRange: [number, number];
  onlyVerified: boolean;
  onlyVip: boolean;
}
