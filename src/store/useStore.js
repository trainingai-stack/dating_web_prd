import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const mockUsers = [
  {
    id: 1,
    nickname: '小雨',
    gender: 'female',
    age: 26,
    height: 165,
    city: '北京',
    district: '朝阳区',
    education: '本科',
    occupation: '产品经理',
    income: '15-20万',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800'
    ],
    bio: '喜欢旅行和摄影，希望找到一个有趣的灵魂一起探索世界。周末喜欢去咖啡馆看书，偶尔也会尝试做饭。',
    interests: ['旅行', '摄影', '咖啡', '阅读', '瑜伽'],
    requirements: {
      ageMin: 26,
      ageMax: 35,
      heightMin: 170,
      heightMax: 185,
      education: '本科及以上',
      city: '北京'
    },
    verified: true,
    photoVerified: true,
    educationVerified: true,
    online: true,
    lastActive: '刚刚',
    createdAt: '2024-01-15'
  },
  {
    id: 2,
    nickname: '阳光男孩',
    gender: 'male',
    age: 28,
    height: 178,
    city: '北京',
    district: '海淀区',
    education: '硕士',
    occupation: '软件工程师',
    income: '30-50万',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800'
    ],
    bio: '程序员一枚，但不是闷葫芦。喜欢健身、看电影、打篮球。希望找到一个能一起运动、一起追剧的另一半。',
    interests: ['健身', '篮球', '电影', '编程', '旅行'],
    requirements: {
      ageMin: 24,
      ageMax: 30,
      heightMin: 160,
      heightMax: 175,
      education: '本科及以上',
      city: '北京'
    },
    verified: true,
    photoVerified: true,
    educationVerified: false,
    online: false,
    lastActive: '2小时前',
    createdAt: '2024-01-10'
  },
  {
    id: 3,
    nickname: '甜甜圈',
    gender: 'female',
    age: 24,
    height: 162,
    city: '上海',
    district: '静安区',
    education: '本科',
    occupation: 'UI设计师',
    income: '10-15万',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    photos: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800'
    ],
    bio: '设计师小姐姐，喜欢画画、追剧、撸猫。希望找到一个温柔有责任心的男生，一起创造美好生活。',
    interests: ['绘画', '猫咪', '追剧', '美食', '手工'],
    requirements: {
      ageMin: 25,
      ageMax: 32,
      heightMin: 170,
      heightMax: 185,
      education: '本科及以上',
      city: '上海'
    },
    verified: true,
    photoVerified: true,
    educationVerified: true,
    online: true,
    lastActive: '在线',
    createdAt: '2024-01-18'
  },
  {
    id: 4,
    nickname: '运动达人',
    gender: 'male',
    age: 30,
    height: 182,
    city: '北京',
    district: '朝阳区',
    education: '本科',
    occupation: '健身教练',
    income: '20-30万',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    photos: [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800'
    ],
    bio: '健身是我的事业也是爱好，希望找到一个也热爱运动的女生，一起跑步、一起健身、一起健康生活。',
    interests: ['健身', '跑步', '游泳', '健康饮食', '户外'],
    requirements: {
      ageMin: 23,
      ageMax: 30,
      heightMin: 158,
      heightMax: 175,
      education: '不限',
      city: '北京'
    },
    verified: true,
    photoVerified: true,
    educationVerified: false,
    online: true,
    lastActive: '在线',
    createdAt: '2024-01-12'
  },
  {
    id: 5,
    nickname: '文艺青年',
    gender: 'female',
    age: 27,
    height: 168,
    city: '杭州',
    district: '西湖区',
    education: '硕士',
    occupation: '编辑',
    income: '15-20万',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
      'https://images.unsplash.com/photo-1502767882583-8c8c8d6a8e63?w=800'
    ],
    bio: '文字工作者，喜欢读书、写作、逛博物馆。相信缘分，希望找到一个能聊得来、三观一致的另一半。',
    interests: ['阅读', '写作', '博物馆', '茶艺', '古典音乐'],
    requirements: {
      ageMin: 27,
      ageMax: 35,
      heightMin: 172,
      heightMax: 185,
      education: '硕士及以上',
      city: '杭州'
    },
    verified: true,
    photoVerified: true,
    educationVerified: true,
    online: false,
    lastActive: '1天前',
    createdAt: '2024-01-08'
  },
  {
    id: 6,
    nickname: '金融精英',
    gender: 'male',
    age: 32,
    height: 175,
    city: '上海',
    district: '浦东新区',
    education: '硕士',
    occupation: '投资经理',
    income: '50万以上',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800'
    ],
    bio: '金融行业从业者，工作忙碌但懂得生活。喜欢高尔夫、红酒、旅行。希望找到一个知性优雅的另一半。',
    interests: ['高尔夫', '红酒', '旅行', '投资', '阅读'],
    requirements: {
      ageMin: 25,
      ageMax: 32,
      heightMin: 160,
      heightMax: 172,
      education: '本科及以上',
      city: '上海'
    },
    verified: true,
    photoVerified: true,
    educationVerified: true,
    online: false,
    lastActive: '3小时前',
    createdAt: '2024-01-05'
  },
  {
    id: 7,
    nickname: '小确幸',
    gender: 'female',
    age: 25,
    height: 160,
    city: '北京',
    district: '西城区',
    education: '本科',
    occupation: '人力资源',
    income: '10-15万',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400',
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800'
    ],
    bio: 'HR小姐姐，性格开朗，喜欢交朋友。周末喜欢逛街、看电影、尝试各种美食。希望找到一个成熟稳重的男生。',
    interests: ['逛街', '美食', '电影', 'K歌', '旅行'],
    requirements: {
      ageMin: 26,
      ageMax: 33,
      heightMin: 170,
      heightMax: 185,
      education: '本科及以上',
      city: '北京'
    },
    verified: true,
    photoVerified: true,
    educationVerified: false,
    online: true,
    lastActive: '在线',
    createdAt: '2024-01-20'
  },
  {
    id: 8,
    nickname: '技术宅',
    gender: 'male',
    age: 27,
    height: 172,
    city: '深圳',
    district: '南山区',
    education: '本科',
    occupation: '前端开发',
    income: '20-30万',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    photos: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800'
    ],
    bio: '程序员，但不是闷葫芦。喜欢打游戏、看动漫、听音乐。希望找到一个能一起宅家、也能一起出去玩的女生。',
    interests: ['游戏', '动漫', '音乐', '美食', '科技'],
    requirements: {
      ageMin: 22,
      ageMax: 28,
      heightMin: 155,
      heightMax: 170,
      education: '不限',
      city: '深圳'
    },
    verified: true,
    photoVerified: false,
    educationVerified: false,
    online: true,
    lastActive: '在线',
    createdAt: '2024-01-16'
  }
]

const currentUser = {
  id: 100,
  nickname: '心动用户',
  gender: 'male',
  age: 28,
  height: 175,
  city: '北京',
  district: '朝阳区',
  education: '本科',
  occupation: '产品经理',
  income: '20-30万',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  photos: [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800'
  ],
  bio: '热爱生活，热爱工作，希望找到一个有趣的灵魂。',
  interests: ['旅行', '摄影', '美食', '电影'],
  requirements: {
    ageMin: 24,
    ageMax: 30,
    heightMin: 160,
    heightMax: 175,
    education: '本科及以上',
    city: '北京'
  },
  verified: true,
  photoVerified: true,
  educationVerified: true
}

const useStore = create(
  persist(
    (set, get) => ({
      currentUser: null,
      users: mockUsers,
      likedUsers: [],
      likedMe: [1, 3, 5],
      mutualLikes: [],
      passedUsers: [],
      conversations: {},
      dates: [],
      notifications: [],
      filters: {
        gender: 'all',
        ageMin: 18,
        ageMax: 50,
        heightMin: 150,
        heightMax: 200,
        education: 'all',
        city: 'all',
        income: 'all'
      },

      login: (userData) => set({ currentUser: userData || currentUser }),
      
      logout: () => set({ currentUser: null }),
      
      updateProfile: (data) => set((state) => ({
        currentUser: { ...state.currentUser, ...data }
      })),

      setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters }
      })),

      getFilteredUsers: () => {
        const state = get()
        const { filters, users, passedUsers, likedUsers } = state
        
        return users.filter(user => {
          if (passedUsers.includes(user.id) || likedUsers.includes(user.id)) return false
          if (filters.gender !== 'all' && user.gender !== filters.gender) return false
          if (user.age < filters.ageMin || user.age > filters.ageMax) return false
          if (user.height < filters.heightMin || user.height > filters.heightMax) return false
          if (filters.education !== 'all' && user.education !== filters.education) return false
          if (filters.city !== 'all' && user.city !== filters.city) return false
          return true
        })
      },

      likeUser: (userId) => set((state) => {
        const newLikedUsers = [...state.likedUsers, userId]
        const newMutualLikes = [...state.mutualLikes]
        const newNotifications = [...state.notifications]
        
        if (state.likedMe.includes(userId)) {
          if (!newMutualLikes.includes(userId)) {
            newMutualLikes.push(userId)
            newNotifications.unshift({
              id: Date.now(),
              type: 'mutual',
              userId: userId,
              message: '你们互相喜欢了对方，快去打个招呼吧！',
              time: new Date().toISOString(),
              read: false
            })
          }
        }
        
        newNotifications.unshift({
          id: Date.now() + 1,
          type: 'like',
          userId: userId,
          message: `你喜欢了 ${state.users.find(u => u.id === userId)?.nickname}`,
          time: new Date().toISOString(),
          read: false
        })
        
        return {
          likedUsers: newLikedUsers,
          mutualLikes: newMutualLikes,
          notifications: newNotifications
        }
      }),

      passUser: (userId) => set((state) => ({
        passedUsers: [...state.passedUsers, userId]
      })),

      unlikeUser: (userId) => set((state) => ({
        likedUsers: state.likedUsers.filter(id => id !== userId),
        mutualLikes: state.mutualLikes.filter(id => id !== userId)
      })),

      sendMessage: (userId, message) => set((state) => {
        const conversation = state.conversations[userId] || []
        const newMessage = {
          id: Date.now(),
          content: message,
          sender: 'me',
          time: new Date().toISOString()
        }
        
        return {
          conversations: {
            ...state.conversations,
            [userId]: [...conversation, newMessage]
          }
        }
      }),

      receiveMessage: (userId, message) => set((state) => {
        const conversation = state.conversations[userId] || []
        const newMessage = {
          id: Date.now(),
          content: message,
          sender: 'other',
          time: new Date().toISOString()
        }
        
        return {
          conversations: {
            ...state.conversations,
            [userId]: [...conversation, newMessage]
          }
        }
      }),

      createDate: (date) => set((state) => ({
        dates: [...state.dates, { ...date, id: Date.now(), status: 'pending' }]
      })),

      updateDateStatus: (dateId, status) => set((state) => ({
        dates: state.dates.map(d => 
          d.id === dateId ? { ...d, status } : d
        )
      })),

      markNotificationRead: (notificationId) => set((state) => ({
        notifications: state.notifications.map(n =>
          n.id === notificationId ? { ...n, read: true } : n
        )
      })),

      markAllNotificationsRead: () => set((state) => ({
        notifications: state.notifications.map(n => ({ ...n, read: true }))
      })),

      addNotification: (notification) => set((state) => ({
        notifications: [{ ...notification, id: Date.now(), read: false }, ...state.notifications]
      })),

      getUserById: (userId) => {
        const state = get()
        return state.users.find(u => u.id === userId)
      },

      getConversation: (userId) => {
        const state = get()
        return state.conversations[userId] || []
      }
    }),
    {
      name: 'dating-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        likedUsers: state.likedUsers,
        passedUsers: state.passedUsers,
        mutualLikes: state.mutualLikes,
        conversations: state.conversations,
        dates: state.dates,
        notifications: state.notifications
      }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...persistedState,
        users: mockUsers
      })
    }
  )
)

export default useStore
