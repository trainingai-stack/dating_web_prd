import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { User, Message, DateRequest, Interest, Chat } from '../types';
import { currentUser, mockUsers, mockMessages, mockDateRequests, mockInterests, mockChats } from '../data/mockData';

interface AppState {
  currentUser: User;
  users: User[];
  messages: Message[];
  dateRequests: DateRequest[];
  interests: Interest[];
  chats: Chat[];
  selectedUser: User | null;
}

type AppAction =
  | { type: 'SET_SELECTED_USER'; payload: User | null }
  | { type: 'SEND_MESSAGE'; payload: Message }
  | { type: 'SEND_INTEREST'; payload: Interest }
  | { type: 'SEND_DATE_REQUEST'; payload: DateRequest }
  | { type: 'ACCEPT_DATE_REQUEST'; payload: string }
  | { type: 'DECLINE_DATE_REQUEST'; payload: string }
  | { type: 'MARK_MESSAGES_READ'; payload: string }
  | { type: 'MARK_MUTUAL_INTEREST'; payload: string };

const initialState: AppState = {
  currentUser,
  users: mockUsers,
  messages: mockMessages,
  dateRequests: mockDateRequests,
  interests: mockInterests,
  chats: mockChats,
  selectedUser: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_SELECTED_USER':
      return { ...state, selectedUser: action.payload };
    case 'SEND_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SEND_INTEREST':
      return { ...state, interests: [...state.interests, action.payload] };
    case 'SEND_DATE_REQUEST':
      return { ...state, dateRequests: [...state.dateRequests, action.payload] };
    case 'ACCEPT_DATE_REQUEST':
      return {
        ...state,
        dateRequests: state.dateRequests.map(dr =>
          dr.id === action.payload ? { ...dr, status: 'accepted' as const } : dr
        ),
      };
    case 'DECLINE_DATE_REQUEST':
      return {
        ...state,
        dateRequests: state.dateRequests.map(dr =>
          dr.id === action.payload ? { ...dr, status: 'declined' as const } : dr
        ),
      };
    case 'MARK_MESSAGES_READ':
      return {
        ...state,
        messages: state.messages.map(m =>
          m.fromUserId === action.payload ? { ...m, read: true } : m
        ),
      };
    case 'MARK_MUTUAL_INTEREST':
      return {
        ...state,
        interests: state.interests.map(i =>
          i.fromUserId === action.payload ? { ...i, mutual: true } : i
        ),
      };
    default:
      return state;
  }
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
