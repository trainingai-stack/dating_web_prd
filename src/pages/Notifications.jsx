import { useNavigate } from 'react-router-dom'
import { Bell, Heart, MessageCircle, Calendar, ChevronLeft, Check } from 'lucide-react'
import useStore from '../store/useStore'

function Notifications() {
  const navigate = useNavigate()
  const notifications = useStore(state => state.notifications)
  const users = useStore(state => state.users)
  const markNotificationRead = useStore(state => state.markNotificationRead)
  const markAllNotificationsRead = useStore(state => state.markAllNotificationsRead)

  const getIcon = (type) => {
    switch (type) {
      case 'mutual':
        return <Heart className="w-5 h-5 text-pink-500" />
      case 'like':
        return <Heart className="w-5 h-5 text-red-500" />
      case 'message':
        return <MessageCircle className="w-5 h-5 text-blue-500" />
      case 'date':
        return <Calendar className="w-5 h-5 text-purple-500" />
      default:
        return <Bell className="w-5 h-5 text-gray-500" />
    }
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

  const handleNotificationClick = (notification) => {
    markNotificationRead(notification.id)
    if (notification.userId) {
      if (notification.type === 'mutual' || notification.type === 'message') {
        navigate(`/chat/${notification.userId}`)
      } else {
        navigate(`/user/${notification.userId}`)
      }
    }
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">通知</h1>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="text-sm text-primary-500 hover:text-primary-600"
          >
            全部已读
          </button>
        )}
      </div>

      {notifications.length > 0 ? (
        <div className="bg-white rounded-xl card-shadow overflow-hidden">
          {notifications.map(notification => {
            const user = notification.userId ? users.find(u => u.id === notification.userId) : null
            return (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`flex items-start gap-3 p-4 hover:bg-gray-50 cursor-pointer border-b last:border-b-0 ${
                  !notification.read ? 'bg-primary-50/50' : ''
                }`}
              >
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  {user ? (
                    <img
                      src={user.avatar}
                      alt=""
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    getIcon(notification.type)
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-gray-800 ${!notification.read ? 'font-medium' : ''}`}>
                      {notification.message}
                    </p>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-primary-500 rounded-full" />
                    )}
                  </div>
                  <p className="text-sm text-gray-400 mt-1">
                    {formatTime(notification.time)}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  {getIcon(notification.type)}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-500">暂无通知</p>
        </div>
      )}
    </div>
  )
}

export default Notifications
