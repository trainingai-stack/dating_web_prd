import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Heart, Eye, EyeOff, Phone, Lock } from 'lucide-react'
import useStore from '../store/useStore'

function Login() {
  const navigate = useNavigate()
  const login = useStore(state => state.login)
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!phone.trim()) {
      setError('请输入手机号')
      return
    }
    if (!password.trim()) {
      setError('请输入密码')
      return
    }
    
    setLoading(true)
    
    setTimeout(() => {
      login()
      navigate('/')
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">欢迎回来</h1>
            <p className="text-gray-500 mt-2">登录缘聚，遇见心动</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                placeholder="请输入手机号"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-field pl-12"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-12 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '登录中...' : '登录'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <span>还没有账号？</span>
            <Link to="/register" className="text-primary-500 hover:text-primary-600 ml-1">
              立即注册
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-center text-xs text-gray-400 mb-4">快速体验</p>
            <button 
              type="button"
              onClick={() => {
                login()
                navigate('/')
              }}
              className="w-full btn-primary py-3 text-lg mb-3"
            >
              体验账号登录
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c4.801 0 8.692-3.287 8.692-7.342 0-4.054-3.89-7.341-8.692-7.341zM5.785 10.09a1.03 1.03 0 110-2.058 1.03 1.03 0 010 2.057zm5.812 0a1.03 1.03 0 110-2.058 1.03 1.03 0 010 2.057zm8.403 6.058c-.073-.32-.04-.66.09-.96l.39-1.03a.59.59 0 00-.213-.665c-1.098-.812-1.976-1.836-2.567-2.994a7.93 7.93 0 01-.726-2.498 7.93 7.93 0 00-.093-.696c-.06-.37-.14-.733-.24-1.088 1.55 1.433 2.51 3.388 2.51 5.544 0 1.553-.49 3.01-1.35 4.287z"/>
              </svg>
              <span className="text-gray-600">微信登录</span>
            </button>
          </div>
        </div>

        <p className="text-center text-white/80 text-xs mt-6">
          登录即表示同意《用户协议》和《隐私政策》
        </p>
      </div>
    </div>
  )
}

export default Login
