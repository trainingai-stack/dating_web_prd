import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Profile, Match, Message, Conversation, DateInvitation, Notification, FilterOptions, TabType } from '../types';
import { currentUser, mockUsers, mockConversations, mockDateInvitations, mockNotifications, userProfiles } from '../data/mockData';

interface StoreState {
  // 当前用户
  currentUser: User | null;
  isLoggedIn: boolean;
  
  // 导航
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  
  // 用户认证
  login: (user: User) => void;
  logout: () => void;
  
  // 用户资料
  updateProfile: (profile: Partial<User>) => void;
  
  // 相亲广场
  users: User[];
  filteredUsers: User[];
  filterOptions: FilterOptions;
  setFilterOptions: (options: Partial<FilterOptions>) => void;
  applyFilters: () => void;
  
  // 喜欢/收藏
  likedUsers: string[];
  toggleLike: (userId: string) => void;
  isLiked: (userId: string) => boolean;
  
  // 匹配
  matches: Match[];
  
  // 对话
  conversations: Conversation[];
  activeConversation: string | null;
  setActiveConversation: (id: string | null) => void;
  sendMessage: (conversationId: string, content: string) => void;
  
  // 约见邀请
  dateInvitations: DateInvitation[];
  sendDateInvitation: (invitation: Omit<DateInvitation, 'id' | 'createdAt' | 'status'>) => void;
  respondToInvitation: (invitationId: string, accept: boolean) => void;
  
  // 通知
  notifications: Notification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  unreadNotificationsCount: () => number;
  
  // 选中的用户资料
  selectedProfile: Profile | null;
  setSelectedProfile: (profile: Profile | null) => void;
  
  // 搜索
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const defaultFilterOptions: FilterOptions = {
  ageRange: [22, 35],
  location: '',
  education: [],
  income: [],
  heightRange: [150, 200],
  onlyVerified: false,
  onlyVip: false,
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // 初始状态
      currentUser: currentUser,
      isLoggedIn: true,
      activeTab: 'square',
      
      users: mockUsers,
      filteredUsers: mockUsers,
      filterOptions: defaultFilterOptions,
      
      likedUsers: ['2', '5'],
      matches: [
        { id: 'match-1', userId: 'current-user', targetUserId: '2', status: 'matched', createdAt: '2024-01-15' },
      ],
      
      conversations: mockConversations,
      activeConversation: null,
      
      dateInvitations: mockDateInvitations,
      
      notifications: mockNotifications,
      
      selectedProfile: null,
      searchQuery: '',
      
      // 导航
      setActiveTab: (tab) => set({ activeTab: tab }),
      
      // 认证
      login: (user) => set({ currentUser: user, isLoggedIn: true }),
      logout: () => set({ currentUser: null, isLoggedIn: false }),
      
      // 更新资料
      updateProfile: (profile) => {
        const { currentUser } = get();
        if (currentUser) {
          set({ currentUser: { ...currentUser, ...profile } });
        }
      },
      
      // 筛选
      setFilterOptions: (options) => {
        set((state) => ({
          filterOptions: { ...state.filterOptions, ...options },
        }));
        get().applyFilters();
      },
      
      applyFilters: () => {
        const { users, filterOptions, searchQuery } = get();
        let filtered = [...users];
        
        // 搜索过滤
        if (searchQuery) {
          filtered = filtered.filter(
            (user) =>
              user.name.includes(searchQuery) ||
              user.occupation.includes(searchQuery) ||
              user.tags.some((tag) => tag.includes(searchQuery))
          );
        }
        
        // 年龄范围
        filtered = filtered.filter(
          (user) => user.age >= filterOptions.ageRange[0] && user.age <= filterOptions.ageRange[1]
        );
        
        // 地区
        if (filterOptions.location) {
          filtered = filtered.filter((user) => user.location.includes(filterOptions.location));
        }
        
        // 学历
        if (filterOptions.education.length > 0) {
          filtered = filtered.filter((user) => filterOptions.education.includes(user.education));
        }
        
        // 收入
        if (filterOptions.income.length > 0) {
          filtered = filtered.filter((user) => filterOptions.income.includes(user.income));
        }
        
        // 身高
        filtered = filtered.filter(
          (user) => user.height >= filterOptions.heightRange[0] && user.height <= filterOptions.heightRange[1]
        );
        
        // 仅认证用户
        if (filterOptions.onlyVerified) {
          filtered = filtered.filter((user) => user.isVerified);
        }
        
        // 仅VIP用户
        if (filterOptions.onlyVip) {
          filtered = filtered.filter((user) => user.isVip);
        }
        
        set({ filteredUsers: filtered });
      },
      
      // 喜欢功能
      toggleLike: (userId) => {
        const { likedUsers, matches, currentUser } = get();
        const isLiked = likedUsers.includes(userId);
        
        if (isLiked) {
          set({ likedUsers: likedUsers.filter((id) => id !== userId) });
        } else {
          set({ likedUsers: [...likedUsers, userId] });
          
          // 模拟双向匹配
          const targetUser = get().users.find((u) => u.id === userId);
          if (targetUser && Math.random() > 0.5) {
            const newMatch: Match = {
              id: `match-${Date.now()}`,
              userId: currentUser!.id,
              targetUserId: userId,
              status: 'matched',
              createdAt: new Date().toISOString(),
            };
            set({ matches: [...matches, newMatch] });
            
            // 添加匹配成功通知
            const newNotification: Notification = {
              id: `notif-${Date.now()}`,
              type: 'match',
              title: '配对成功',
              content: `你和 ${targetUser.name} 互相喜欢了！`,
              isRead: false,
              createdAt: new Date().toLocaleString('zh-CN'),
              data: { userId },
            };
            set({ notifications: [newNotification, ...get().notifications] });
          }
        }
      },
      
      isLiked: (userId) => get().likedUsers.includes(userId),
      
      // 对话
      setActiveConversation: (id) => set({ activeConversation: id }),
      
      sendMessage: (conversationId, content) => {
        const { conversations, currentUser } = get();
        const conversation = conversations.find((c) => c.id === conversationId);
        
        if (conversation && currentUser) {
          const newMessage: Message = {
            id: `msg-${Date.now()}`,
            senderId: currentUser.id,
            receiverId: conversation.participantId,
            content,
            type: 'text',
            timestamp: new Date().toLocaleString('zh-CN'),
            isRead: false,
          };
          
          const updatedConversations = conversations.map((c) =>
            c.id === conversationId
              ? { ...c, lastMessage: newMessage, updatedAt: newMessage.timestamp }
              : c
          );
          
          set({ conversations: updatedConversations });
        }
      },
      
      // 约见邀请
      sendDateInvitation: (invitation) => {
        const newInvitation: DateInvitation = {
          ...invitation,
          id: `inv-${Date.now()}`,
          status: 'pending',
          createdAt: new Date().toLocaleString('zh-CN'),
        };
        set({ dateInvitations: [...get().dateInvitations, newInvitation] });
      },
      
      respondToInvitation: (invitationId, accept) => {
        const { dateInvitations } = get();
        const updated = dateInvitations.map((inv) =>
          inv.id === invitationId ? { ...inv, status: accept ? 'accepted' : 'rejected' } : inv
        );
        set({ dateInvitations: updated });
      },
      
      // 通知
      markNotificationAsRead: (id) => {
        const { notifications } = get();
        const updated = notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n));
        set({ notifications: updated });
      },
      
      markAllNotificationsAsRead: () => {
        const { notifications } = get();
        const updated = notifications.map((n) => ({ ...n, isRead: true }));
        set({ notifications: updated });
      },
      
      unreadNotificationsCount: () => {
        return get().notifications.filter((n) => !n.isRead).length;
      },
      
      // 选中的用户资料
      setSelectedProfile: (profile) => set({ selectedProfile: profile }),
      
      // 搜索
      setSearchQuery: (query) => {
        set({ searchQuery: query });
        get().applyFilters();
      },
    }),
    {
      name: 'dating-app-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isLoggedIn: state.isLoggedIn,
        likedUsers: state.likedUsers,
        matches: state.matches,
        filterOptions: state.filterOptions,
      }),
    }
  )
);
