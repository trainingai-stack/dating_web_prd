import { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Send, Image, Smile, Calendar, MoreVertical } from 'lucide-react'
import useStore from '../store/useStore'

function Chat() {
  const { id } = useParams()
  const navigate = useNavigate()
  const messagesEndRef = useRef(null)
  
  const getUserById = useStore(state => state.getUserById)
  const getConversation = useStore(state => state.getConversation)
  const sendMessage = useStore(state => state.sendMessage)
  const receiveMessage = useStore(state => state.receiveMessage)
  const mutualLikes = useStore(state => state.mutualLikes)

  const [message, setMessage] = useState('')
  const [showDateModal, setShowDateModal] = useState(false)
  const [dateForm, setDateForm] = useState({
    time: '',
    location: '',
    note: ''
  })

  const user = getUserById(parseInt(id))
  const conversation = getConversation(parseInt(id))
  const isMutual = mutualLikes.includes(parseInt(id))

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation])

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">用户不存在</p>
        <button onClick={() => navigate('/messages')} className="mt-4 text-primary-500">
          返回
        </button>
      </div>
    )
  }

  const handleSend = () => {
    if (!message.trim()) return
    sendMessage(parseInt(id), message)
    setMessage('')
    
    setTimeout(() => {
      const responses = [
        '你好呀~ 很高兴认识你！',
        '哈哈，我也觉得我们挺合适的~',
        '你的兴趣爱好也很棒呢！',
        '周末有空一起出来玩吗？',
        '你平时喜欢做什么呢？'
      ]
      receiveMessage(parseInt(id), responses[Math.floor(Math.random() * responses.length)])
    }, 1000)
  }

  const handleCreateDate = () => {
    if (!dateForm.time || !dateForm.location) return
    useStore.getState().createDate({
      userId: parseInt(id),
      user: user,
      time: dateForm.time,
      location: dateForm.location,
      note: dateForm.note
    })
    setShowDateModal(false)
    navigate('/dates')
  }

  const formatTime = (time) => {
    const date = new Date(time)
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }

  const emojis = ['😊', '😂', '🥰', '😍', '🤗', '😄', '😘', '🥳', '😜', '🤩']

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b">
        <button onClick={() => navigate('/messages')} className="text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <img
          src={user.avatar}
          alt={user.nickname}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="font-medium text-gray-800">{user.nickname}</div>
          <div className="text-sm text-gray-500">
            {user.online ? (
              <span className="text-green-500">在线</span>
            ) : (
              <span>{user.lastActive}</span>
            )}
          </div>
        </div>
        {isMutual && (
          <button
            onClick={() => setShowDateModal(true)}
            className="p-2 hover:bg-gray-100 rounded-full"
            title="发起约见"
          >
            <Calendar className="w-5 h-5 text-primary-500" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {conversation.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">💕</span>
            </div>
            <p className="text-gray-500">你们互相心动了</p>
            <p className="text-sm text-gray-400">发送第一条消息开始聊天吧~</p>
          </div>
        )}
        
        {conversation.map((msg, index) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-end gap-2 max-w-[70%] ${msg.sender === 'me' ? 'flex-row-reverse' : ''}`}>
              {msg.sender === 'other' && (
                <img
                  src={user.avatar}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover"
                />
              )}
              <div>
                <div
                  className={`px-4 py-2 rounded-2xl ${
                    msg.sender === 'me'
                      ? 'bg-primary-500 text-white rounded-br-md'
                      : 'bg-gray-100 text-gray-800 rounded-bl-md'
                  }`}
                >
                  {msg.content}
                </div>
                <div className={`text-xs text-gray-400 mt-1 ${msg.sender === 'me' ? 'text-right' : ''}`}>
                  {formatTime(msg.time)}
                </div>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t pt-4">
        <div className="flex items-center gap-2 mb-2">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Image className="w-5 h-5 text-gray-500" />
          </button>
          <div className="flex gap-1">
            {emojis.slice(0, 5).map((emoji, index) => (
              <button
                key={index}
                onClick={() => setMessage(prev => prev + emoji)}
                className="w-8 h-8 hover:bg-gray-100 rounded-full flex items-center justify-center text-lg"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="输入消息..."
            className="flex-1 input-field"
          />
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="btn-primary px-4 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {showDateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-bold">发起约见</h3>
              <button onClick={() => setShowDateModal(false)}>
                <span className="text-gray-500 text-2xl">&times;</span>
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <img src={user.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-medium">{user.nickname}</div>
                  <div className="text-sm text-gray-500">{user.age}岁 · {user.city}</div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">约见时间</label>
                <input
                  type="datetime-local"
                  value={dateForm.time}
                  onChange={(e) => setDateForm({ ...dateForm, time: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">约见地点</label>
                <input
                  type="text"
                  placeholder="请输入约见地点"
                  value={dateForm.location}
                  onChange={(e) => setDateForm({ ...dateForm, location: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">备注信息</label>
                <textarea
                  placeholder="可以简单描述一下约见安排..."
                  value={dateForm.note}
                  onChange={(e) => setDateForm({ ...dateForm, note: e.target.value })}
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none h-20 focus:outline-none focus:border-primary-500"
                />
              </div>

              <button
                onClick={handleCreateDate}
                disabled={!dateForm.time || !dateForm.location}
                className="w-full btn-primary py-3 disabled:opacity-50"
              >
                发送约见邀请
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Chat
