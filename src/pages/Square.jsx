import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, X, Heart, XCircle, MapPin, GraduationCap, DollarSign } from 'lucide-react'
import useStore from '../store/useStore'

function Square() {
  const navigate = useNavigate()
  const users = useStore(state => state.users)
  const likedUsers = useStore(state => state.likedUsers)
  const passedUsers = useStore(state => state.passedUsers)
  const filters = useStore(state => state.filters)
  const setFilters = useStore(state => state.setFilters)
  const likeUser = useStore(state => state.likeUser)
  const passUser = useStore(state => state.passUser)

  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [localFilters, setLocalFilters] = useState(filters)

  const filteredUsers = users.filter(user => {
    if (passedUsers.includes(user.id) || likedUsers.includes(user.id)) return false
    if (localFilters.gender !== 'all' && user.gender !== localFilters.gender) return false
    if (user.age < localFilters.ageMin || user.age > localFilters.ageMax) return false
    if (user.height < localFilters.heightMin || user.height > localFilters.heightMax) return false
    if (localFilters.education !== 'all' && user.education !== localFilters.education) return false
    if (localFilters.city !== 'all' && user.city !== localFilters.city) return false
    if (searchQuery && !user.nickname.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const handleApplyFilters = () => {
    setFilters(localFilters)
    setShowFilters(false)
  }

  const handleResetFilters = () => {
    const defaultFilters = {
      gender: 'all',
      ageMin: 18,
      ageMax: 50,
      heightMin: 150,
      heightMax: 200,
      education: 'all',
      city: 'all',
      income: 'all'
    }
    setLocalFilters(defaultFilters)
  }

  const handleLike = (userId) => {
    likeUser(userId)
  }

  const handlePass = (userId) => {
    passUser(userId)
  }

  const cities = [...new Set(users.map(u => u.city))]

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索用户昵称..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <button
          onClick={() => setShowFilters(true)}
          className={`px-4 py-2 rounded-lg border flex items-center gap-2 transition-colors ${
            showFilters ? 'border-primary-500 text-primary-500 bg-primary-50' : 'border-gray-200 text-gray-600 hover:border-gray-300'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="hidden sm:inline">筛选</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {localFilters.gender !== 'all' && (
          <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm flex items-center gap-1">
            {localFilters.gender === 'male' ? '男' : '女'}
            <X className="w-4 h-4 cursor-pointer" onClick={() => setLocalFilters({ ...localFilters, gender: 'all' })} />
          </span>
        )}
        {(localFilters.ageMin !== 18 || localFilters.ageMax !== 50) && (
          <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm flex items-center gap-1">
            {localFilters.ageMin}-{localFilters.ageMax}岁
            <X className="w-4 h-4 cursor-pointer" onClick={() => setLocalFilters({ ...localFilters, ageMin: 18, ageMax: 50 })} />
          </span>
        )}
        {localFilters.city !== 'all' && (
          <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm flex items-center gap-1">
            {localFilters.city}
            <X className="w-4 h-4 cursor-pointer" onClick={() => setLocalFilters({ ...localFilters, city: 'all' })} />
          </span>
        )}
      </div>

      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
          <div className="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">筛选条件</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <div className="p-4 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">性别</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setLocalFilters({ ...localFilters, gender: 'all' })}
                    className={`flex-1 py-2 rounded-lg border-2 transition-colors ${
                      localFilters.gender === 'all' ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200'
                    }`}
                  >
                    全部
                  </button>
                  <button
                    onClick={() => setLocalFilters({ ...localFilters, gender: 'male' })}
                    className={`flex-1 py-2 rounded-lg border-2 transition-colors ${
                      localFilters.gender === 'male' ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200'
                    }`}
                  >
                    男
                  </button>
                  <button
                    onClick={() => setLocalFilters({ ...localFilters, gender: 'female' })}
                    className={`flex-1 py-2 rounded-lg border-2 transition-colors ${
                      localFilters.gender === 'female' ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200'
                    }`}
                  >
                    女
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  年龄：{localFilters.ageMin} - {localFilters.ageMax}岁
                </label>
                <div className="flex gap-4">
                  <input
                    type="range"
                    min="18"
                    max="60"
                    value={localFilters.ageMin}
                    onChange={(e) => setLocalFilters({ ...localFilters, ageMin: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="18"
                    max="60"
                    value={localFilters.ageMax}
                    onChange={(e) => setLocalFilters({ ...localFilters, ageMax: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  身高：{localFilters.heightMin} - {localFilters.heightMax}cm
                </label>
                <div className="flex gap-4">
                  <input
                    type="range"
                    min="150"
                    max="200"
                    value={localFilters.heightMin}
                    onChange={(e) => setLocalFilters({ ...localFilters, heightMin: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="150"
                    max="200"
                    value={localFilters.heightMax}
                    onChange={(e) => setLocalFilters({ ...localFilters, heightMax: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">学历</label>
                <div className="flex flex-wrap gap-2">
                  {['all', '本科', '硕士', '博士'].map(edu => (
                    <button
                      key={edu}
                      onClick={() => setLocalFilters({ ...localFilters, education: edu })}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                        localFilters.education === edu ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200'
                      }`}
                    >
                      {edu === 'all' ? '不限' : edu}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">城市</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setLocalFilters({ ...localFilters, city: 'all' })}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      localFilters.city === 'all' ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200'
                    }`}
                  >
                    不限
                  </button>
                  {cities.map(city => (
                    <button
                      key={city}
                      onClick={() => setLocalFilters({ ...localFilters, city })}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                        localFilters.city === city ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t p-4 flex gap-3">
              <button onClick={handleResetFilters} className="flex-1 btn-outline">
                重置
              </button>
              <button onClick={handleApplyFilters} className="flex-1 btn-primary">
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="text-sm text-gray-500">
        共找到 {filteredUsers.length} 位用户
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map(user => (
          <div
            key={user.id}
            className="bg-white rounded-xl overflow-hidden card-shadow"
          >
            <div 
              className="aspect-[4/3] relative cursor-pointer"
              onClick={() => navigate(`/user/${user.id}`)}
            >
              <img 
                src={user.avatar} 
                alt={user.nickname}
                className="w-full h-full object-cover"
              />
              {user.online && (
                <div className="absolute top-3 right-3 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                  在线
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-lg">{user.nickname}</span>
                  {user.verified && (
                    <span className="px-1.5 py-0.5 bg-blue-500 text-white text-xs rounded">
                      已认证
                    </span>
                  )}
                </div>
                <div className="text-white/80 text-sm mt-1">
                  {user.age}岁 · {user.height}cm · {user.city}
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <GraduationCap className="w-4 h-4" />
                <span>{user.education}</span>
                <span>·</span>
                <span>{user.occupation}</span>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {user.interests.slice(0, 4).map((interest, i) => (
                  <span 
                    key={i}
                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handlePass(user.id)}
                  className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                >
                  <XCircle className="w-5 h-5" />
                  跳过
                </button>
                <button
                  onClick={() => handleLike(user.id)}
                  className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center justify-center gap-1"
                >
                  <Heart className="w-5 h-5" />
                  喜欢
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-500">没有找到符合条件的用户</p>
          <button 
            onClick={handleResetFilters}
            className="mt-4 text-primary-500 hover:text-primary-600"
          >
            重置筛选条件
          </button>
        </div>
      )}
    </div>
  )
}

export default Square
