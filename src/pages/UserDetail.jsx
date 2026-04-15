import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, ChevronLeft, MapPin, GraduationCap, Briefcase, DollarSign, Check, X, Calendar, Clock } from 'lucide-react'
import useStore from '../store/useStore'

function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const getUserById = useStore(state => state.getUserById)
  const currentUser = useStore(state => state.currentUser)
  const likedUsers = useStore(state => state.likedUsers)
  const mutualLikes = useStore(state => state.mutualLikes)
  const likeUser = useStore(state => state.likeUser)
  const unlikeUser = useStore(state => state.unlikeUser)
  const conversations = useStore(state => state.conversations)
  const sendMessage = useStore(state => state.sendMessage)

  const [currentPhoto, setCurrentPhoto] = useState(0)
  const [showDateModal, setShowDateModal] = useState(false)
  const [showChatModal, setShowChatModal] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [dateForm, setDateForm] = useState({
    time: '',
    location: '',
    note: ''
  })

  const user = getUserById(parseInt(id))
  const isLiked = likedUsers.includes(parseInt(id))
  const isMutual = mutualLikes.includes(parseInt(id))
  const hasConversation = conversations[id] && conversations[id].length > 0

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">用户不存在</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-primary-500">
          返回
        </button>
      </div>
    )
  }

  const handleLike = () => {
    if (isLiked) {
      unlikeUser(parseInt(id))
    } else {
      likeUser(parseInt(id))
    }
  }

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return
    sendMessage(parseInt(id), chatMessage)
    setChatMessage('')
    setShowChatModal(false)
    navigate(`/chat/${id}`)
  }

  const handleCreateDate = () => {
    if (!dateForm.time || !dateForm.location) return
    const dates = useStore.getState().dates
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

  const quickMessages = [
    '你好，看了你的资料，觉得我们很合适~',
    '你的兴趣爱好很棒，有机会一起交流~',
    '很高兴认识你，期待你的回复~'
  ]

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
      >
        <ChevronLeft className="w-5 h-5" />
        返回
      </button>

      <div className="bg-white rounded-2xl overflow-hidden card-shadow">
        <div className="relative">
          <img
            src={user.photos[currentPhoto]}
            alt={user.nickname}
            className="w-full aspect-[4/3] object-cover"
          />
          
          {user.photos.length > 1 && (
            <>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {user.photos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPhoto(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      currentPhoto === index ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPhoto(prev => Math.max(0, prev - 1))}
                disabled={currentPhoto === 0}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 rounded-full flex items-center justify-center text-white disabled:opacity-30"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setCurrentPhoto(prev => Math.min(user.photos.length - 1, prev + 1))}
                disabled={currentPhoto === user.photos.length - 1}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 rounded-full flex items-center justify-center text-white disabled:opacity-30"
              >
                <ChevronLeft className="w-6 h-6 rotate-180" />
              </button>
            </>
          )}

          <div className="absolute top-4 right-4 flex gap-2">
            {user.verified && (
              <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full flex items-center gap-1">
                <Check className="w-3 h-3" />
                实名
              </span>
            )}
            {user.photoVerified && (
              <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full flex items-center gap-1">
                <Check className="w-3 h-3" />
                照片
              </span>
            )}
          </div>

          {user.online && (
            <div className="absolute top-4 left-4 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
              在线
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{user.nickname}</h1>
              <div className="flex items-center gap-3 text-gray-500 mt-1">
                <span>{user.age}岁</span>
                <span>·</span>
                <span>{user.height}cm</span>
                <span>·</span>
                <span>{user.city}</span>
              </div>
            </div>
            {isMutual && (
              <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm flex items-center gap-1">
                <Heart className="w-4 h-4" />
                互相心动
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2 text-gray-600">
              <GraduationCap className="w-5 h-5 text-gray-400" />
              <span>{user.education}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Briefcase className="w-5 h-5 text-gray-400" />
              <span>{user.occupation}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <DollarSign className="w-5 h-5 text-gray-400" />
              <span>{user.income}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5 text-gray-400" />
              <span>{user.district}</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-medium text-gray-800 mb-2">自我介绍</h3>
            <p className="text-gray-600 leading-relaxed">{user.bio}</p>
          </div>

          <div className="mb-6">
            <h3 className="font-medium text-gray-800 mb-2">兴趣爱好</h3>
            <div className="flex flex-wrap gap-2">
              {user.interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-primary-50 text-primary-600 rounded-full text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {user.requirements && (
            <div className="mb-6 p-4 bg-gray-50 rounded-xl">
              <h3 className="font-medium text-gray-800 mb-3">择偶要求</h3>
              <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                <div>年龄：{user.requirements.ageMin}-{user.requirements.ageMax}岁</div>
                <div>身高：{user.requirements.heightMin}-{user.requirements.heightMax}cm</div>
                <div>学历：{user.requirements.education}</div>
                <div>地区：{user.requirements.city}</div>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleLike}
              className={`flex-1 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
                isLiked
                  ? 'bg-pink-100 text-pink-600'
                  : 'border-2 border-gray-200 text-gray-600 hover:border-primary-500 hover:text-primary-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              {isLiked ? '已喜欢' : '喜欢'}
            </button>
            
            {(isMutual || hasConversation) ? (
              <button
                onClick={() => navigate(`/chat/${id}`)}
                className="flex-1 btn-primary py-3 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                发消息
              </button>
            ) : (
              <button
                onClick={() => setShowChatModal(true)}
                className="flex-1 btn-primary py-3 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                打个招呼
              </button>
            )}

            {isMutual && (
              <button
                onClick={() => setShowDateModal(true)}
                className="flex-1 py-3 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                约见
              </button>
            )}
          </div>
        </div>
      </div>

      {showChatModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-bold">打个招呼</h3>
              <button onClick={() => setShowChatModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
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
                <p className="text-sm text-gray-500 mb-2">选择开场白：</p>
                <div className="space-y-2">
                  {quickMessages.map((msg, index) => (
                    <button
                      key={index}
                      onClick={() => setChatMessage(msg)}
                      className={`w-full text-left p-3 rounded-lg text-sm transition-colors ${
                        chatMessage === msg ? 'bg-primary-50 text-primary-600 border-2 border-primary-500' : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      {msg}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="或输入自定义消息..."
                className="w-full p-3 border border-gray-200 rounded-lg resize-none h-24 focus:outline-none focus:border-primary-500"
              />

              <button
                onClick={handleSendMessage}
                disabled={!chatMessage.trim()}
                className="w-full btn-primary py-3 disabled:opacity-50"
              >
                发送
              </button>
            </div>
          </div>
        </div>
      )}

      {showDateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-bold">发起约见</h3>
              <button onClick={() => setShowDateModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Clock className="w-4 h-4 inline mr-1" />
                  约见时间
                </label>
                <input
                  type="datetime-local"
                  value={dateForm.time}
                  onChange={(e) => setDateForm({ ...dateForm, time: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  约见地点
                </label>
                <input
                  type="text"
                  placeholder="请输入约见地点"
                  value={dateForm.location}
                  onChange={(e) => setDateForm({ ...dateForm, location: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  备注信息
                </label>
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

export default UserDetail
