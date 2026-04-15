import { useNavigate } from 'react-router-dom'
import { MessageCircle, Heart, ChevronRight, Search } from 'lucide-react'
import { useApp } from '../context/AppContext'

const MessagesPage = () => {
  const navigate = useNavigate()
  const { state } = useApp()
  const { chats, users, interests } = state

  const newInterests = interests.filter(i => i.toUserId === 'user-me' && !i.mutual)

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50">
      <div className="bg-white px-5 py-4 sticky top-0 z-10 border-b border-gray-100">
        <h1 className="text-xl font-bold text-gray-800">消息</h1>
      </div>

      <div className="px-5 py-4">
        <div className="relative">
          <div className="bg-gray-100 rounded-xl px-4 py-3 flex items-center gap-3">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              placeholder="搜索聊天..."
              className="bg-transparent outline-none flex-1 text-sm text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>
      </div>

      {newInterests.length > 0 && (
        <div className="px-5 mb-4">
          <div
            onClick={() => navigate('/center')}
            className="bg-gradient-to-r from-primary-500 to-primary-400 rounded-2xl p-4 text-white cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Heart size={24} fill="white" />
                </div>
                <div>
                  <h3 className="font-bold">新的兴趣标记</h3>
                  <p className="text-white/80 text-sm">
                    有 {newInterests.length} 人标记了对你感兴趣
                  </p>
                </div>
              </div>
              <ChevronRight size={20} className="text-white/70" />
            </div>
          </div>
        </div>
      )}

      <div className="px-5">
        <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <MessageCircle size={18} className="text-primary-500" />
          我的聊天
        </h2>

        {chats.length === 0 ? (
          <div className="bg-white rounded-2xl card-shadow p-8 text-center">
            <MessageCircle size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">还没有聊天记录</p>
            <p className="text-sm text-gray-400 mt-1">去相亲广场发现心动的TA吧</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl card-shadow overflow-hidden">
            {chats.map((chat, index) => {
              const partner = users.find(u => u.id === chat.partnerId)
              return (
                <div
                  key={chat.id}
                  onClick={() => navigate(`/chat/${chat.partnerId}`)}
                  className={`flex items-center p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                    index !== chats.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className="relative mr-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden">
                      <img src={partner?.avatar} alt="" className="w-full h-full object-cover" />
                    </div>
                    {partner?.online && (
                      <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-800">{partner?.name}</span>
                      <span className="text-xs text-gray-400">{chat.lastMessageTime}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm text-gray-500 truncate max-w-[200px]">
                        {chat.lastMessage}
                      </p>
                      {chat.unreadCount > 0 && (
                        <span className="bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="px-5 mt-6 mb-8">
        <h2 className="font-bold text-gray-800 mb-3">推荐开始聊天</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {users.slice(0, 4).map((user) => (
            <div
              key={user.id}
              onClick={() => navigate(`/chat/${user.id}`)}
              className="flex-shrink-0 bg-white rounded-2xl card-shadow p-4 w-32 text-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden mx-auto mb-2">
                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
              </div>
              <p className="font-medium text-gray-800 text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">{user.age}岁</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MessagesPage
