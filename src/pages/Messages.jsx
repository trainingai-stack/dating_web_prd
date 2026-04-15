import { useNavigate } from 'react-router-dom'
import { Search, MessageCircle, Heart, Clock } from 'lucide-react'
import useStore from '../store/useStore'

function Messages() {
  const navigate = useNavigate()
  const users = useStore(state => state.users)
  const conversations = useStore(state => state.conversations)
  const mutualLikes = useStore(state => state.mutualLikes)

  const chatUsers = users.filter(u => 
    mutualLikes.includes(u.id) || (conversations[u.id] && conversations[u.id].length > 0)
  )

  const getLastMessage = (userId) => {
    const conv = conversations[userId]
    if (!conv || conv.length === 0) return null
    return conv[conv.length - 1]
  }

  const formatTime = (time) => {
    const date = new Date(time)
    const now = new Date()
    const diff = now - date
    
    if (diff < 60000) return '刚刚'
    if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`
    return date.toLocaleDateString()
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">消息</h1>
      </div>

      {mutualLikes.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-500 mb-3">互相心动</h3>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {users.filter(u => mutualLikes.includes(u.id)).map(user => (
              <div
                key={user.id}
                onClick={() => navigate(`/chat/${user.id}`)}
                className="flex-shrink-0 text-center cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.nickname}
                    className="w-16 h-16 rounded-full object-cover border-2 border-pink-500"
                  />
                  {user.online && (
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="mt-1 text-sm text-gray-600 truncate w-16">{user.nickname}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="搜索聊天记录..."
          className="input-field pl-10"
        />
      </div>

      {chatUsers.length > 0 ? (
        <div className="bg-white rounded-xl card-shadow overflow-hidden">
          {chatUsers.map(user => {
            const lastMessage = getLastMessage(user.id)
            return (
              <div
                key={user.id}
                onClick={() => navigate(`/chat/${user.id}`)}
                className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
              >
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.nickname}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  {user.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-800">{user.nickname}</span>
                    {lastMessage && (
                      <span className="text-xs text-gray-400">{formatTime(lastMessage.time)}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500 truncate">
                    {lastMessage ? (
                      <span>{lastMessage.sender === 'me' ? '你: ' : ''}{lastMessage.content}</span>
                    ) : (
                      <span className="text-pink-500">互相心动了，快去打个招呼吧~</span>
                    )}
                  </div>
                </div>
                <MessageCircle className="w-5 h-5 text-gray-300" />
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-500 mb-2">暂无聊天记录</p>
          <p className="text-sm text-gray-400">去相亲广场看看吧~</p>
          <button
            onClick={() => navigate('/square')}
            className="mt-4 btn-primary"
          >
            去看看
          </button>
        </div>
      )}
    </div>
  )
}

export default Messages
