import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, MapPin, MessageCircle, Check, X, ChevronRight } from 'lucide-react'
import useStore from '../store/useStore'

function Dates() {
  const navigate = useNavigate()
  const dates = useStore(state => state.dates)
  const updateDateStatus = useStore(state => state.updateDateStatus)

  const [activeTab, setActiveTab] = useState('pending')

  const tabs = [
    { key: 'pending', label: '待确认', status: 'pending' },
    { key: 'confirmed', label: '已确认', status: 'confirmed' },
    { key: 'completed', label: '已完成', status: 'completed' },
    { key: 'cancelled', label: '已取消', status: 'cancelled' }
  ]

  const getFilteredDates = () => {
    return dates.filter(d => d.status === activeTab)
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    return {
      date: date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' }),
      weekday: weekdays[date.getDay()],
      time: date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }
  }

  const handleConfirm = (dateId) => {
    updateDateStatus(dateId, 'confirmed')
  }

  const handleCancel = (dateId) => {
    updateDateStatus(dateId, 'cancelled')
  }

  const handleComplete = (dateId) => {
    updateDateStatus(dateId, 'completed')
  }

  const filteredDates = getFilteredDates()

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">约见管理</h1>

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
              {dates.filter(d => d.status === tab.status).length}
            </span>
          </button>
        ))}
      </div>

      {filteredDates.length > 0 ? (
        <div className="space-y-4">
          {filteredDates.map(date => {
            const { date: dateStr, weekday, time } = formatDate(date.time)
            return (
              <div key={date.id} className="bg-white rounded-xl card-shadow overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={date.user?.avatar}
                      alt={date.user?.nickname}
                      className="w-16 h-16 rounded-xl object-cover cursor-pointer"
                      onClick={() => navigate(`/user/${date.userId}`)}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-gray-800">{date.user?.nickname}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          date.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                          date.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                          date.status === 'completed' ? 'bg-blue-100 text-blue-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {date.status === 'pending' && '待确认'}
                          {date.status === 'confirmed' && '已确认'}
                          {date.status === 'completed' && '已完成'}
                          {date.status === 'cancelled' && '已取消'}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {date.user?.age}岁 · {date.user?.city}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-gray-50 rounded-lg space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{dateStr} {weekday}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{date.location}</span>
                    </div>
                    {date.note && (
                      <div className="text-gray-500 text-sm pt-2 border-t border-gray-200">
                        {date.note}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 mt-4">
                    {date.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleConfirm(date.id)}
                          className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center justify-center gap-1"
                        >
                          <Check className="w-4 h-4" />
                          确认
                        </button>
                        <button
                          onClick={() => handleCancel(date.id)}
                          className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                        >
                          <X className="w-4 h-4" />
                          取消
                        </button>
                      </>
                    )}
                    
                    {date.status === 'confirmed' && (
                      <>
                        <button
                          onClick={() => navigate(`/chat/${date.userId}`)}
                          className="flex-1 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center justify-center gap-1"
                        >
                          <MessageCircle className="w-4 h-4" />
                          联系TA
                        </button>
                        <button
                          onClick={() => handleComplete(date.id)}
                          className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                          完成约见
                        </button>
                        <button
                          onClick={() => handleCancel(date.id)}
                          className="py-2 px-4 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                          取消
                        </button>
                      </>
                    )}

                    {date.status === 'completed' && (
                      <button
                        onClick={() => navigate(`/user/${date.userId}`)}
                        className="flex-1 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                      >
                        查看资料
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-500 mb-2">暂无约见记录</p>
          <p className="text-sm text-gray-400 mb-4">互相心动后可以发起约见哦~</p>
          <button
            onClick={() => navigate('/likes')}
            className="btn-primary"
          >
            查看心动列表
          </button>
        </div>
      )}
    </div>
  )
}

export default Dates
