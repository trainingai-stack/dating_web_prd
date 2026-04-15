import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, X, MapPin, Briefcase, GraduationCap, ChevronLeft, ChevronRight, Filter, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { User } from '../types'

const SquarePage = () => {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { users } = state

  const [currentIndex, setCurrentIndex] = useState(0)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    minAge: 20,
    maxAge: 35,
    distance: 20,
  })

  const currentUser = users[currentIndex]

  const handleLike = (user: User) => {
    const interest = {
      id: `interest-${Date.now()}`,
      fromUserId: 'user-me',
      toUserId: user.id,
      timestamp: new Date().toISOString(),
      mutual: Math.random() > 0.5,
    }
    dispatch({ type: 'SEND_INTEREST', payload: interest })
    
    if (interest.mutual) {
      setTimeout(() => {
        alert(`🎉 恭喜！你和${user.name}互相关注了，快去打个招呼吧！`)
        navigate(`/chat/${user.id}`)
      }, 300)
    } else {
      setCurrentIndex((prev) => (prev + 1) % users.length)
    }
  }

  const handlePass = () => {
    setCurrentIndex((prev) => (prev + 1) % users.length)
  }

  if (!currentUser) return null

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50">
      <div className="bg-white px-5 py-4 sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">相亲广场</h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <Filter size={20} className="text-gray-600" />
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 p-4 bg-gray-50 rounded-xl animate-fade-in">
            <h3 className="font-semibold text-gray-700 mb-3">筛选条件</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">年龄范围: {filters.minAge} - {filters.maxAge}岁</label>
                <input
                  type="range"
                  min="18"
                  max="50"
                  value={filters.minAge}
                  onChange={(e) => setFilters({ ...filters, minAge: Number(e.target.value) })}
                  className="w-full mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">距离: {filters.distance}km以内</label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={filters.distance}
                  onChange={(e) => setFilters({ ...filters, distance: Number(e.target.value) })}
                  className="w-full mt-1"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-5 py-6">
        <div className="relative">
          {users.slice(Math.max(0, currentIndex), currentIndex + 2).map((user, index) => (
            <div
              key={user.id}
              className={`bg-white rounded-3xl card-shadow overflow-hidden transition-all duration-500 ${
                index === 0 ? 'scale-100 z-10' : 'scale-95 translate-y-4 z-0 opacity-60'
              }`}
              style={{ position: index === 0 ? 'relative' : 'absolute', inset: 0 }}
            >
              {index === 0 && (
                <>
                  <div className="relative h-96">
                    <img
                      src={user.photos[0]}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
                        <Sparkles size={18} className="text-primary-500" />
                        <span className="font-bold text-primary-600">{user.matchRate}% 匹配</span>
                      </div>
                    </div>

                    {user.online && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-green-500 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 font-medium">
                          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                          在线
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <h2 className="text-2xl font-bold">{user.name}</h2>
                        <span className="text-xl">{user.age}岁</span>
                        {user.verified && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">
                            实名认证
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-white/90">
                        <div className="flex items-center gap-1">
                          <MapPin size={14} />
                          <span>{user.distance}km</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase size={14} />
                          <span>{user.occupation}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <GraduationCap size={14} />
                          <span>{user.education}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-semibold text-gray-700">关于我</span>
                      <button
                        onClick={() => navigate(`/user/${user.id}`)}
                        className="text-primary-500 text-sm"
                      >
                        查看详情 →
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">{user.introduction}</p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {user.interests.slice(0, 5).map((interest, i) => (
                        <span
                          key={i}
                          className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {user.personalityTags.slice(0, 4).map((tag, i) => (
                        <span
                          key={i}
                          className="bg-primary-50 text-primary-600 text-xs px-3 py-1.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="px-5 pb-6 flex justify-center items-center gap-6">
                    <button
                      onClick={handlePass}
                      className="w-16 h-16 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center hover:border-gray-300 hover:bg-gray-50 transition-all shadow-lg"
                    >
                      <X size={28} className="text-gray-400" />
                    </button>
                    <button
                      onClick={() => navigate(`/user/${user.id}`)}
                      className="w-14 h-14 rounded-full bg-white border-2 border-blue-200 flex items-center justify-center hover:border-blue-300 hover:bg-blue-50 transition-all shadow-lg"
                    >
                      <ChevronRight size={24} className="text-blue-500" />
                    </button>
                    <button
                      onClick={() => handleLike(user)}
                      className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center hover:opacity-90 transition-all shadow-lg animate-pulse-slow"
                    >
                      <Heart size={28} className="text-white" fill="white" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            左滑跳过，右滑喜欢，点击查看详情
          </p>
          <p className="text-xs text-gray-400 mt-1">
            还有 {users.length - currentIndex - 1} 位用户等你发现
          </p>
        </div>
      </div>
    </div>
  )
}

export default SquarePage
