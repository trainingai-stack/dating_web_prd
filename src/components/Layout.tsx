import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Home, Users, MessageCircle, User, Heart } from 'lucide-react'

const Layout = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/square', icon: Heart, label: '相亲广场' },
    { path: '/messages', icon: MessageCircle, label: '消息' },
    { path: '/center', icon: User, label: '我的' },
  ]

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Outlet />
      
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50">
        <div className="max-w-md mx-auto flex justify-around items-center h-16 px-4">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-200 ${
                isActive(item.path)
                  ? 'text-primary-500'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <item.icon
                size={24}
                className={`transition-all duration-200 ${
                  isActive(item.path) ? 'scale-110' : ''
                }`}
              />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Layout
