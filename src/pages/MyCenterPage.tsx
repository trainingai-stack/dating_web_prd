import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Heart, Calendar, Settings, Bell, Shield, HelpCircle, ChevronRight, Check, X, MessageCircle, Star, LogOut, Sparkles, MapPin } from 'lucide-react'
import { useApp } from '../context/AppContext'

const MyCenterPage = () => {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { currentUser, interests, dateRequests, users } = state

  const [activeTab, setActiveTab] = useState('date')

  const menuItems = [
    { icon: Sparkles, label: '我的特权', desc: '会员专属权益', badge: 'NEW' },
    { icon: Heart, label: '我关注的', desc: `${interests.filter(i => i.fromUserId === 'user-me').length}人` },
    { icon: Star, label: '关注我的', desc: `${interests.filter(i => i.toUserId === 'user-me').length}人` },
    { icon: Calendar, label: '我的约会', desc: `${dateRequests.filter(d => d.status === 'accepted').length}次` },
    { icon: Bell, label: '消息通知', desc: '推送设置' },
    { icon: Shield, label: '隐私设置', desc: '安全防护' },
    { icon: Settings, label: '账号设置', desc: '资料管理' },
    { icon: HelpCircle, label: '帮助与客服', desc: '常见问题' },
  ]

  const pendingDateRequests = dateRequests.filter(d => d.status === 'pending' && d.toUserId === 'user-me')

  const handleAcceptDate = (id: string) => {
    dispatch({ type: 'ACCEPT_DATE_REQUEST', payload: id })
    alert('已接受约见邀请！')
  }

  const handleDeclineDate = (id: string) => {
    dispatch({ type: 'DECLINE_DATE_REQUEST', payload: id })
    alert('已拒绝约见邀请')
  }

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50">
      <div className="gradient-bg text-white px-5 pt-12 pb-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold">我的</h1>
          <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Settings size={20} />
          </button>
        </div>

        <div
          onClick={() => navigate('/profile')}
          className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4"
        >
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/30">
            <img src={currentUser.avatar} alt="avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold">{currentUser.name}</h2>
              {currentUser.verified && (
                <span className="bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                  已认证
                </span>
              )}
            </div>
            <p className="text-white/70 text-sm mt-1">
              {currentUser.occupation} · {currentUser.location}
            </p>
          </div>
          <ChevronRight size={20} className="text-white/70" />
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold">{interests.filter(i => i.mutual).length}</div>
            <div className="text-white/70 text-xs">互相关注</div>
          </div>
          <div className="text-center border-x border-white/20">
            <div className="text-2xl font-bold">{pendingDateRequests.length}</div>
            <div className="text-white/70 text-xs">待处理邀请</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{dateRequests.filter(d => d.status === 'accepted').length}</div>
            <div className="text-white/70 text-xs">成功约会</div>
          </div>
        </div>
      </div>

      {pendingDateRequests.length > 0 && (
        <div className="px-5 -mt-4">
          <div className="bg-white rounded-2xl card-shadow p-4">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-secondary-500" />
              待处理的约见邀请
            </h3>
            {pendingDateRequests.map((dr) => {
              const fromUser = users.find(u => u.id === dr.fromUserId)
              return (
                <div key={dr.id} className="bg-gray-50 rounded-xl p-4 mb-3 last:mb-0">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={fromUser?.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800">{fromUser?.name}</div>
                      <div className="text-sm text-gray-500">想约你{dr.activity}</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <Calendar size={14} className="text-primary-500" />
                      <span>{dr.date} {dr.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={14} className="text-primary-500" />
                      <span>{dr.location}</span>
                    </div>
                    {dr.message && (
                      <p className="text-sm text-gray-500 mt-2 italic">"{dr.message}"</p>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleDeclineDate(dr.id)}
                      className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-medium"
                    >
                      <X size={16} />
                      婉拒
                    </button>
                    <button
                      onClick={() => handleAcceptDate(dr.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-primary-400 text-white py-2.5 rounded-xl font-medium"
                    >
                      <Check size={16} />
                      接受
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="px-5 mt-5">
        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center mr-4">
                <item.icon size={20} className="text-primary-500" />
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800">{item.label}</span>
                  {item.badge && (
                    <span className="bg-secondary-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-sm text-gray-500">{item.desc}</span>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mt-5 mb-8">
        <button className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-500 py-4 rounded-xl font-medium">
          <LogOut size={18} />
          退出登录
        </button>
        <p className="text-center text-xs text-gray-400 mt-4">
          缘分天空 v1.0.0
        </p>
      </div>
    </div>
  )
}

export default MyCenterPage
