import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { Home, Users, Heart, MessageCircle, User, Bell } from 'lucide-react'
import useStore from '../store/useStore'

function Layout() {
  const navigate = useNavigate()
  const currentUser = useStore(state => state.currentUser)
  const notifications = useStore(state => state.notifications)
  const unreadCount = notifications?.filter(n => !n.read).length || 0

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/square', icon: Users, label: '广场' },
    { path: '/likes', icon: Heart, label: '喜欢' },
    { path: '/messages', icon: MessageCircle, label: '消息' },
    { path: '/profile', icon: User, label: '我的' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-primary-500">缘聚</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/notifications')}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigate('/profile')}
            >
              <img 
                src={currentUser?.avatar} 
                alt="avatar" 
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-sm text-gray-700 hidden sm:block">{currentUser?.nickname}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 pb-24">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-around items-center h-16">
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `
                  flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors
                  ${isActive ? 'text-primary-500' : 'text-gray-500 hover:text-gray-700'}
                `}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Layout
