export interface User {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  avatar: string;
  location: string;
  occupation: string;
  education: string;
  height: number;
  weight: number;
  salary: string;
  maritalStatus: string;
  introduction: string;
  interests: string[];
  lifestyle: string[];
  personalityTags: string[];
  photos: string[];
  birthDate: string;
  zodiac: string;
  smoking: boolean;
  drinking: boolean;
  hasChild: boolean;
  wantChild: boolean;
  verified: boolean;
  online: boolean;
  lastActive: string;
  distance: number;
  matchRate: number;
}

export interface Message {
  id: string;
  fromUserId: string;
  toUserId: string;
  content: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'date_request' | 'date_accept' | 'date_decline' | 'interest';
}

export interface Match {
  id: string;
  userId1: string;
  userId2: string;
  timestamp: string;
  mutual: boolean;
}

export interface DateRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  date: string;
  time: string;
  location: string;
  activity: string;
  message: string;
  status: 'pending' | 'accepted' | 'declined';
  timestamp: string;
}

export interface Interest {
  id: string;
  fromUserId: string;
  toUserId: string;
  timestamp: string;
  mutual: boolean;
}

export interface Chat {
  id: string;
  partnerId: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}
