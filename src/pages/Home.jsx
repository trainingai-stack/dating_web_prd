import { useNavigate } from 'react-router-dom'
import { Heart, Users, MessageCircle, Calendar, ChevronRight, Sparkles } from 'lucide-react'
import useStore from '../store/useStore'

function Home() {
  const navigate = useNavigate()
  const currentUser = useStore(state => state.currentUser)
  const users = useStore(state => state.users)
  const mutualLikes = useStore(state => state.mutualLikes)
  const likedUsers = useStore(state => state.likedUsers)
  const conversations = useStore(state => state.conversations)

  const recommendedUsers = users.slice(0, 4)
  
  const onlineUsers = users.filter(u => u.online).length
  
  const stats = [
    { label: '互相心动', value: mutualLikes.length, icon: Heart, color: 'text-pink-500' },
    { label: '喜欢我的', value: 3, icon: Users, color: 'text-blue-500' },
    { label: '我的喜欢', value: likedUsers.length, icon: Heart, color: 'text-purple-500' },
    { label: '在线用户', value: onlineUsers, icon: Sparkles, color: 'text-green-500' }
  ]

  const quickActions = [
    { label: '相亲广场', desc: '发现更多优质用户', icon: Users, path: '/square', color: 'bg-pink-500' },
    { label: '我的消息', desc: '查看聊天记录', icon: MessageCircle, path: '/messages', color: 'bg-blue-500' },
    { label: '约见管理', desc: '管理约见安排', icon: Calendar, path: '/dates', color: 'bg-purple-500' }
  ]

  return (
    <div className="space-y-6">
      <div className="gradient-bg rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          你好，{currentUser?.nickname || '用户'}
        </h1>
        <p className="text-white/80">今天也要加油寻找缘分哦~</p>
        
        <div className="grid grid-cols-4 gap-4 mt-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-white/80 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, index) => (
          <div
            key={index}
            onClick={() => navigate(action.path)}
            className="bg-white rounded-xl p-4 card-shadow cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-800">{action.label}</div>
                <div className="text-sm text-gray-500">{action.desc}</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">今日推荐</h2>
          <button 
            onClick={() => navigate('/square')}
            className="text-primary-500 text-sm hover:text-primary-600"
          >
            查看更多
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recommendedUsers.map(user => (
            <div
              key={user.id}
              onClick={() => navigate(`/user/${user.id}`)}
              className="bg-white rounded-xl overflow-hidden card-shadow cursor-pointer hover:scale-105 transition-transform"
            >
              <div className="aspect-square relative">
                <img 
                  src={user.avatar} 
                  alt={user.nickname}
                  className="w-full h-full object-cover"
                />
                {user.online && (
                  <div className="absolute top-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <div className="text-white font-medium">{user.nickname}</div>
                  <div className="text-white/80 text-sm">{user.age}岁 · {user.city}</div>
                </div>
              </div>
              <div className="p-3">
                <div className="flex flex-wrap gap-1">
                  {user.interests.slice(0, 3).map((interest, i) => (
                    <span 
                      key={i}
                      className="px-2 py-0.5 bg-primary-50 text-primary-600 text-xs rounded-full"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {mutualLikes.length > 0 && (
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-800">有 {mutualLikes.length} 人和你互相心动</div>
              <div className="text-sm text-gray-500">快去打个招呼吧~</div>
            </div>
            <button 
              onClick={() => navigate('/likes')}
              className="btn-primary text-sm"
            >
              去看看
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl p-4 card-shadow">
        <h3 className="font-bold text-gray-800 mb-3">完善资料，提升曝光</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">基本信息</span>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-4/5 h-full bg-primary-500" />
              </div>
              <span className="text-sm text-gray-500">80%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">照片认证</span>
            <span className="text-sm text-green-500">已完成</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">实名认证</span>
            <span className="text-sm text-green-500">已完成</span>
          </div>
        </div>
        <button 
          onClick={() => navigate('/profile')}
          className="w-full mt-4 py-2 text-primary-500 hover:bg-primary-50 rounded-lg transition-colors"
        >
          完善资料
        </button>
      </div>
    </div>
  )
}

export default Home
