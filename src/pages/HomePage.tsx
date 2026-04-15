import { useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, Calendar, Sparkles, MapPin, ChevronRight, Search } from 'lucide-react'
import { useApp } from '../context/AppContext'

const HomePage = () => {
  const navigate = useNavigate()
  const { state } = useApp()
  const { currentUser, users } = state

  const featuredUsers = users.slice(0, 3)
  const quickActions = [
    { icon: Heart, label: '缘分匹配', desc: '发现心动的TA', color: 'from-pink-500 to-rose-500', path: '/square' },
    { icon: MessageCircle, label: '我的消息', desc: '查看聊天', color: 'from-blue-500 to-cyan-500', path: '/messages' },
    { icon: Calendar, label: '约会安排', desc: '约见管理', color: 'from-orange-500 to-amber-500', path: '/center' },
    { icon: Sparkles, label: '每日推荐', desc: '精准匹配', color: 'from-purple-500 to-pink-500', path: '/square' },
  ]

  return (
    <div className="animate-fade-in">
      <div className="gradient-bg text-white px-5 pt-12 pb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-white/80 text-sm">你好，{currentUser.name}</p>
            <h1 className="text-2xl font-bold mt-1">遇见你心仪的TA</h1>
          </div>
          <button
            onClick={() => navigate('/profile')}
            className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30"
          >
            <img src={currentUser.avatar} alt="avatar" className="w-full h-full object-cover" />
          </button>
        </div>

        <div className="relative">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3">
            <Search size={20} className="text-white/70" />
            <input
              type="text"
              placeholder="搜索年龄、地区、爱好..."
              className="bg-transparent text-white placeholder-white/70 outline-none flex-1 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="px-5 -mt-4">
        <div className="bg-white rounded-2xl card-shadow p-4 grid grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => navigate(action.path)}
              className="flex flex-col items-center gap-2"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center`}>
                <action.icon size={22} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-gray-700">{action.label}</span>
              <span className="text-[10px] text-gray-400">{action.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 px-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-800">今日推荐</h2>
          <button
            onClick={() => navigate('/square')}
            className="text-primary-500 text-sm font-medium flex items-center gap-1"
          >
            查看全部 <ChevronRight size={16} />
          </button>
        </div>

        <div className="space-y-4">
          {featuredUsers.map((user) => (
            <div
              key={user.id}
              onClick={() => navigate(`/user/${user.id}`)}
              className="bg-white rounded-2xl card-shadow card-hover overflow-hidden cursor-pointer"
            >
              <div className="relative h-48">
                <img
                  src={user.photos[0]}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold">{user.name}, {user.age}</h3>
                    {user.verified && (
                      <span className="bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                        已认证
                      </span>
                    )}
                    {user.online && (
                      <span className="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        在线
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-white/80 mt-1">
                    <MapPin size={14} />
                    <span>{user.location} · {user.distance}km</span>
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 text-primary-600 text-xs font-bold px-2 py-1 rounded-full">
                    匹配度 {user.matchRate}%
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600 line-clamp-2">{user.introduction}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {user.personalityTags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="bg-primary-50 text-primary-600 text-xs px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 px-5 mb-6">
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-5 text-white">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
              <Sparkles size={28} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">开启缘分匹配</h3>
              <p className="text-white/80 text-sm">基于你的喜好，每天为你推荐最匹配的TA</p>
            </div>
            <button
              onClick={() => navigate('/square')}
              className="bg-white text-primary-600 px-4 py-2 rounded-xl font-semibold text-sm hover:bg-white/90 transition-colors"
            >
              立即开始
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
