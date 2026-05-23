import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, User } from 'lucide-react'
import useStore from '../store/useStore'

function Likes() {
  const navigate = useNavigate()
  const users = useStore(state => state.users)
  const likedUsers = useStore(state => state.likedUsers)
  const likedMe = useStore(state => state.likedMe)
  const mutualLikes = useStore(state => state.mutualLikes)
  const unlikeUser = useStore(state => state.unlikeUser)
  const likeUser = useStore(state => state.likeUser)

  const [activeTab, setActiveTab] = useState('mutual')

  const getLikedUsersList = () => users.filter(u => likedUsers.includes(u.id))
  const getLikedMeList = () => users.filter(u => likedMe.includes(u.id))
  const getMutualLikesList = () => users.filter(u => mutualLikes.includes(u.id))

  const tabs = [
    { key: 'mutual', label: '互相心动', count: mutualLikes.length },
    { key: 'likedMe', label: '喜欢我的', count: likedMe.length },
    { key: 'liked', label: '我喜欢的', count: likedUsers.length }
  ]

  const renderUserCard = (user, type) => (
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
          <div className="text-white font-bold text-lg">{user.nickname}</div>
          <div className="text-white/80 text-sm">
            {user.age}岁 · {user.height}cm · {user.city}
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex flex-wrap gap-1 mb-4">
          {user.interests.slice(0, 3).map((interest, i) => (
            <span
              key={i}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {interest}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          {type === 'mutual' && (
            <>
              <button
                onClick={() => navigate(`/chat/${user.id}`)}
                className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center justify-center gap-1"
              >
                <MessageCircle className="w-4 h-4" />
                打招呼
              </button>
              <button
                onClick={() => unlikeUser(user.id)}
                className="py-2 px-4 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
            </>
          )}

          {type === 'likedMe' && (
            <>
              <button
                onClick={() => likeUser(user.id)}
                className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center justify-center gap-1"
              >
                <Heart className="w-4 h-4" />
                喜欢TA
              </button>
              <button
                onClick={() => navigate(`/user/${user.id}`)}
                className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
              >
                <User className="w-4 h-4" />
                查看资料
              </button>
            </>
          )}

          {type === 'liked' && (
            <>
              {mutualLikes.includes(user.id) ? (
                <button
                  onClick={() => navigate(`/chat/${user.id}`)}
                  className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center justify-center gap-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  发消息
                </button>
              ) : (
                <button
                  onClick={() => navigate(`/user/${user.id}`)}
                  className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                >
                  <User className="w-4 h-4" />
                  查看资料
                </button>
              )}
              <button
                onClick={() => unlikeUser(user.id)}
                className="py-2 px-4 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )

  const getCurrentList = () => {
    switch (activeTab) {
      case 'mutual':
        return { list: getMutualLikesList(), type: 'mutual' }
      case 'likedMe':
        return { list: getLikedMeList(), type: 'likedMe' }
      case 'liked':
        return { list: getLikedUsersList(), type: 'liked' }
      default:
        return { list: [], type: '' }
    }
  }

  const { list: currentList, type: currentType } = getCurrentList()

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">心动列表</h1>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              activeTab === tab.key
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab.label}
            <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-sm">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {currentList.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentList.map(user => renderUserCard(user, currentType))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-500 mb-2">
            {activeTab === 'mutual' && '还没有互相心动的人'}
            {activeTab === 'likedMe' && '还没有人喜欢你'}
            {activeTab === 'liked' && '你还没有喜欢任何人'}
          </p>
          <p className="text-sm text-gray-400 mb-4">
            {activeTab === 'mutual' && '去相亲广场看看吧~'}
            {activeTab === 'likedMe' && '完善资料可以增加曝光哦~'}
            {activeTab === 'liked' && '去相亲广场看看吧~'}
          </p>
          <button
            onClick={() => navigate('/square')}
            className="btn-primary"
          >
            去相亲广场
          </button>
        </div>
      )}
    </div>
  )
}

export default Likes
