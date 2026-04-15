import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Heart, MessageCircle, Calendar, MapPin, Briefcase, GraduationCap, Ruler, DollarSign, Star, Check, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

const UserDetailPage = () => {
  const { userId } = useParams()
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const user = state.users.find((u) => u.id === userId)

  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [showDateModal, setShowDateModal] = useState(false)
  const [dateForm, setDateForm] = useState({
    date: '',
    time: '18:00',
    location: '三里屯太古里',
    activity: '晚餐',
    message: '',
  })

  if (!user) return null

  const handleSendInterest = () => {
    const interest = {
      id: `interest-${Date.now()}`,
      fromUserId: 'user-me',
      toUserId: user.id,
      timestamp: new Date().toISOString(),
      mutual: Math.random() > 0.4,
    }
    dispatch({ type: 'SEND_INTEREST', payload: interest })

    if (interest.mutual) {
      alert(`🎉 恭喜！你和${user.name}互相关注了！`)
    } else {
      alert(`已向${user.name}发送兴趣标记，请等待回应~`)
    }
  }

  const handleSendDateRequest = () => {
    const dateRequest = {
      id: `date-${Date.now()}`,
      fromUserId: 'user-me',
      toUserId: user.id,
      ...dateForm,
      status: 'pending' as const,
      timestamp: new Date().toISOString(),
    }
    dispatch({ type: 'SEND_DATE_REQUEST', payload: dateRequest })
    setShowDateModal(false)
    alert(`已向${user.name}发出约见邀请！`)
  }

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50 pb-24">
      <div className="relative">
        <div className="relative h-80">
          <img
            src={user.photos[currentPhotoIndex]}
            alt={user.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

          <button
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>

          {user.photos.length > 1 && (
            <>
              <button
                onClick={() => setCurrentPhotoIndex((prev) => Math.max(0, prev - 1))}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center"
              >
                <ChevronLeft size={18} className="text-white" />
              </button>
              <button
                onClick={() => setCurrentPhotoIndex((prev) => Math.min(user.photos.length - 1, prev + 1))}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center"
              >
                <ChevronRight size={18} className="text-white" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {user.photos.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentPhotoIndex ? 'bg-white w-6' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="px-5 -mt-8 relative z-10">
          <div className="bg-white rounded-2xl card-shadow p-5">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
                  <span className="text-lg text-gray-500">{user.age}岁</span>
                  {user.verified && (
                    <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Check size={10} />
                      已认证
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-gray-500 mt-1">
                  <MapPin size={14} />
                  <span className="text-sm">{user.location} · {user.distance}km</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white px-3 py-2 rounded-xl">
                <div className="text-xs opacity-80">匹配度</div>
                <div className="text-xl font-bold">{user.matchRate}%</div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 mt-5">
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <Ruler size={18} className="mx-auto text-primary-500 mb-1" />
                <div className="text-lg font-bold text-gray-800">{user.height}cm</div>
                <div className="text-xs text-gray-500">身高</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <Briefcase size={18} className="mx-auto text-primary-500 mb-1" />
                <div className="text-sm font-bold text-gray-800 truncate">{user.occupation}</div>
                <div className="text-xs text-gray-500">职业</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <GraduationCap size={18} className="mx-auto text-primary-500 mb-1" />
                <div className="text-lg font-bold text-gray-800">{user.education}</div>
                <div className="text-xs text-gray-500">学历</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <DollarSign size={18} className="mx-auto text-primary-500 mb-1" />
                <div className="text-sm font-bold text-gray-800">{user.salary}</div>
                <div className="text-xs text-gray-500">月薪</div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 mt-5">
          <div className="bg-white rounded-2xl card-shadow p-5">
            <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Star size={18} className="text-primary-500" />
              个人介绍
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">{user.introduction}</p>
          </div>
        </div>

        <div className="px-5 mt-5">
          <div className="bg-white rounded-2xl card-shadow p-5">
            <h2 className="font-bold text-gray-800 mb-3">兴趣爱好</h2>
            <div className="flex flex-wrap gap-2">
              {user.interests.map((interest, i) => (
                <span
                  key={i}
                  className="bg-primary-50 text-primary-600 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 mt-5">
          <div className="bg-white rounded-2xl card-shadow p-5">
            <h2 className="font-bold text-gray-800 mb-3">性格标签</h2>
            <div className="flex flex-wrap gap-2">
              {user.personalityTags.map((tag, i) => (
                <span
                  key={i}
                  className="bg-secondary-50 text-secondary-600 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 mt-5">
          <div className="bg-white rounded-2xl card-shadow p-5">
            <h2 className="font-bold text-gray-800 mb-3">生活方式</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className={`flex items-center gap-2 p-3 rounded-xl ${user.smoking ? 'bg-gray-100' : 'bg-green-50'}`}>
                {user.smoking ? <X size={16} className="text-gray-400" /> : <Check size={16} className="text-green-500" />}
                <span className="text-sm">{user.smoking ? '吸烟' : '不吸烟'}</span>
              </div>
              <div className={`flex items-center gap-2 p-3 rounded-xl ${!user.drinking ? 'bg-green-50' : 'bg-gray-100'}`}>
                {!user.drinking ? <Check size={16} className="text-green-500" /> : <X size={16} className="text-gray-400" />}
                <span className="text-sm">{user.drinking ? '喝酒' : '不喝酒'}</span>
              </div>
              <div className={`flex items-center gap-2 p-3 rounded-xl ${user.wantChild ? 'bg-green-50' : 'bg-gray-100'}`}>
                {user.wantChild ? <Check size={16} className="text-green-500" /> : <X size={16} className="text-gray-400" />}
                <span className="text-sm">{user.wantChild ? '想要孩子' : '不想要孩子'}</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-gray-100">
                <Star size={16} className="text-gray-400" />
                <span className="text-sm">{user.zodiac}座</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 z-50">
        <div className="max-w-md mx-auto flex gap-3">
          <button
            onClick={handleSendInterest}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-primary-400 text-white py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            <Heart size={20} fill="white" />
            标记兴趣
          </button>
          <button
            onClick={() => navigate(`/chat/${user.id}`)}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
          >
            <MessageCircle size={20} />
            搭讪聊天
          </button>
          <button
            onClick={() => setShowDateModal(true)}
            className="w-14 flex items-center justify-center bg-gradient-to-r from-secondary-500 to-secondary-400 text-white rounded-xl hover:opacity-90 transition-opacity"
          >
            <Calendar size={22} />
          </button>
        </div>
      </div>

      {showDateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-t-3xl p-6 animate-slide-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">发起约见</h3>
              <button onClick={() => setShowDateModal(false)} className="text-gray-400">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">约会日期</label>
                <input
                  type="date"
                  value={dateForm.date}
                  onChange={(e) => setDateForm({ ...dateForm, date: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">约会时间</label>
                <select
                  value={dateForm.time}
                  onChange={(e) => setDateForm({ ...dateForm, time: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700"
                >
                  <option value="10:00">上午 10:00</option>
                  <option value="12:00">中午 12:00</option>
                  <option value="14:00">下午 14:00</option>
                  <option value="16:00">下午 16:00</option>
                  <option value="18:00">傍晚 18:00</option>
                  <option value="19:30">晚上 19:30</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">约会地点</label>
                <input
                  type="text"
                  value={dateForm.location}
                  onChange={(e) => setDateForm({ ...dateForm, location: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">活动类型</label>
                <select
                  value={dateForm.activity}
                  onChange={(e) => setDateForm({ ...dateForm, activity: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700"
                >
                  <option value="晚餐">晚餐约会</option>
                  <option value="咖啡">下午茶</option>
                  <option value="电影">看电影</option>
                  <option value="散步">公园散步</option>
                  <option value="运动">一起运动</option>
                  <option value="展览">看展览</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">附言</label>
                <textarea
                  value={dateForm.message}
                  onChange={(e) => setDateForm({ ...dateForm, message: e.target.value })}
                  placeholder="想对TA说点什么..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 h-24 resize-none"
                />
              </div>
            </div>

            <button
              onClick={handleSendDateRequest}
              disabled={!dateForm.date}
              className="w-full mt-6 bg-gradient-to-r from-secondary-500 to-secondary-400 text-white py-4 rounded-xl font-semibold disabled:opacity-50"
            >
              发送约见邀请
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserDetailPage
