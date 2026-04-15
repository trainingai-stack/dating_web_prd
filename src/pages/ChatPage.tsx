import { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Phone, Video, Send, Image, Smile, Calendar, Heart } from 'lucide-react'
import { useApp } from '../context/AppContext'

const ChatPage = () => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const partner = state.users.find((u) => u.id === userId)
  const userMessages = state.messages.filter(
    (m) => (m.fromUserId === userId && m.toUserId === 'user-me') ||
           (m.fromUserId === 'user-me' && m.toUserId === userId)
  )

  const [newMessage, setNewMessage] = useState('')
  const [showQuickReplies, setShowQuickReplies] = useState(true)

  const quickReplies = [
    '你好呀~',
    '看了你的资料，感觉我们很像呢',
    '周末有空吗？一起出来坐坐？',
    '你平时都喜欢做什么？',
  ]

  const autoReplies = [
    '嗯嗯，我也是这么觉得的~',
    '好呀好呀，周末我一般都有空 😊',
    '哈哈，你真有趣！',
    '对了，你平时喜欢看电影吗？',
    '听说最近有部不错的电影上映呢~',
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [userMessages])

  const handleSendMessage = (content: string = newMessage) => {
    if (!content.trim()) return

    const message = {
      id: `msg-${Date.now()}`,
      fromUserId: 'user-me',
      toUserId: userId!,
      content: content.trim(),
      timestamp: new Date().toISOString(),
      read: false,
      type: 'text' as const,
    }
    dispatch({ type: 'SEND_MESSAGE', payload: message })
    setNewMessage('')
    setShowQuickReplies(false)

    setTimeout(() => {
      const autoReply = {
        id: `msg-${Date.now() + 1}`,
        fromUserId: userId!,
        toUserId: 'user-me',
        content: autoReplies[Math.floor(Math.random() * autoReplies.length)],
        timestamp: new Date().toISOString(),
        read: false,
        type: 'text' as const,
      }
      dispatch({ type: 'SEND_MESSAGE', payload: autoReply })
    }, 1500 + Math.random() * 1500)
  }

  if (!partner) return null

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white px-5 py-4 sticky top-0 z-10 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/messages')} className="text-gray-600">
            <ArrowLeft size={22} />
          </button>
          <div className="relative">
            <img src={partner.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
            {partner.online && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
            )}
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">{partner.name}</h2>
            <p className="text-xs text-gray-400">
              {partner.online ? '在线' : partner.lastActive}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-primary-500">
            <Phone size={20} />
          </button>
          <button className="text-primary-500">
            <Video size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="text-center mb-6">
          <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
            今天
          </span>
        </div>

        {userMessages.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-primary-100 mx-auto mb-4 flex items-center justify-center">
              <Heart size={28} className="text-primary-500" />
            </div>
            <p className="text-gray-600">你和{partner.name}互相关注了</p>
            <p className="text-sm text-gray-400 mt-1">打个招呼开始聊天吧~</p>
          </div>
        )}

        {userMessages.map((msg) => {
          const isMe = msg.fromUserId === 'user-me'
          return (
            <div
              key={msg.id}
              className={`flex mb-4 ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              {!isMe && (
                <img
                  src={partner.avatar}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover mr-2 mt-1"
                />
              )}
              <div
                className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
                  isMe
                    ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white rounded-br-sm'
                    : 'bg-white text-gray-800 rounded-bl-sm card-shadow'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    isMe ? 'text-white/70' : 'text-gray-400'
                  }`}
                >
                  {new Date(msg.timestamp).toLocaleTimeString('zh-CN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      {showQuickReplies && userMessages.length === 0 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-400 mb-2">快捷消息</p>
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleSendMessage(reply)}
                className="bg-white border border-primary-200 text-primary-600 px-3 py-1.5 rounded-full text-sm hover:bg-primary-50 transition-colors"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white border-t border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <button className="text-gray-400 hover:text-gray-600">
            <Image size={22} />
          </button>
          <button className="text-gray-400 hover:text-gray-600">
            <Smile size={22} />
          </button>
          <button
            onClick={() => alert('约会功能：选择时间地点')}
            className="text-gray-400 hover:text-primary-500"
          >
            <Calendar size={22} />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="输入消息..."
              className="w-full bg-gray-100 rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <button
            onClick={() => handleSendMessage()}
            disabled={!newMessage.trim()}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              newMessage.trim()
                ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatPage
