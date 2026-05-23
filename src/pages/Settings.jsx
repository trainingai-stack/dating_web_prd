import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Shield, Bell, Lock, Eye, UserX, HelpCircle, Info, LogOut } from 'lucide-react'
import useStore from '../store/useStore'

function Settings() {
  const navigate = useNavigate()
  const currentUser = useStore(state => state.currentUser)
  const logout = useStore(state => state.logout)

  const [settings, setSettings] = useState({
    showOnline: true,
    allowMessage: 'all',
    allowView: 'all',
    notifications: true
  })

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuSections = [
    {
      title: '隐私设置',
      items: [
        {
          icon: Eye,
          label: '谁可以看我的资料',
          value: settings.allowView === 'all' ? '所有人' : '仅关注的人',
          onClick: () => setSettings(prev => ({
            ...prev,
            allowView: prev.allowView === 'all' ? 'followed' : 'all'
          }))
        },
        {
          icon: UserX,
          label: '谁可以给我发消息',
          value: settings.allowMessage === 'all' ? '所有人' : '仅关注的人',
          onClick: () => setSettings(prev => ({
            ...prev,
            allowMessage: prev.allowMessage === 'all' ? 'followed' : 'all'
          }))
        },
        {
          icon: Shield,
          label: '在线状态',
          value: settings.showOnline ? '显示' : '隐藏',
          onClick: () => setSettings(prev => ({ ...prev, showOnline: !prev.showOnline }))
        }
      ]
    },
    {
      title: '通知设置',
      items: [
        {
          icon: Bell,
          label: '消息通知',
          value: settings.notifications ? '开启' : '关闭',
          onClick: () => setSettings(prev => ({ ...prev, notifications: !prev.notifications }))
        }
      ]
    },
    {
      title: '账号安全',
      items: [
        {
          icon: Lock,
          label: '修改密码',
          onClick: () => {}
        },
        {
          icon: Shield,
          label: '账号保护',
          onClick: () => {}
        }
      ]
    },
    {
      title: '其他',
      items: [
        {
          icon: HelpCircle,
          label: '帮助中心',
          onClick: () => {}
        },
        {
          icon: Info,
          label: '关于我们',
          onClick: () => {}
        }
      ]
    }
  ]

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ChevronLeft className="w-5 h-5" />
        返回
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">设置</h1>

      <div className="space-y-6">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h3 className="text-sm font-medium text-gray-500 mb-3">{section.title}</h3>
            <div className="bg-white rounded-xl card-shadow overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  onClick={item.onClick}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <span className="text-gray-800">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.value && (
                      <span className="text-sm text-gray-500">{item.value}</span>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-white rounded-xl card-shadow overflow-hidden">
          <div
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 p-4 text-red-500 hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>退出登录</span>
          </div>
        </div>

        <div className="text-center text-sm text-gray-400 py-4">
          <p>缘聚 v1.0.0</p>
          <p className="mt-1">© 2024 缘聚相亲平台</p>
        </div>
      </div>
    </div>
  )
}

export default Settings
