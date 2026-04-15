import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Heart, Eye, EyeOff, Phone, Lock, User } from 'lucide-react'
import useStore from '../store/useStore'

function Register() {
  const navigate = useNavigate()
  const login = useStore(state => state.login)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    phone: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    gender: 'male',
    code: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const sendCode = () => {
    if (!formData.phone.trim()) {
      setError('请输入手机号')
      return
    }
    if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      setError('请输入正确的手机号')
      return
    }
    
    setCountdown(60)
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleStep1 = () => {
    setError('')
    
    if (!formData.phone.trim()) {
      setError('请输入手机号')
      return
    }
    if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      setError('请输入正确的手机号')
      return
    }
    if (!formData.code.trim()) {
      setError('请输入验证码')
      return
    }
    
    setStep(2)
  }

  const handleStep2 = () => {
    setError('')
    
    if (!formData.password.trim()) {
      setError('请输入密码')
      return
    }
    if (formData.password.length < 6) {
      setError('密码至少6位')
      return
    }
    if (formData.password !== formData.confirmPassword) {
      setError('两次密码不一致')
      return
    }
    
    setStep(3)
  }

  const handleStep3 = async () => {
    setError('')
    
    if (!formData.nickname.trim()) {
      setError('请输入昵称')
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
            <h1 className="text-2xl font-bold text-gray-800">注册账号</h1>
            <p className="text-gray-500 mt-2">加入缘聚，开启缘分之旅</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= s ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {s}
                  </div>
                  {s < 3 && (
                    <div className={`w-8 h-1 ${step > s ? 'bg-primary-500' : 'bg-gray-200'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="请输入手机号"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input-field pl-12"
                />
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  name="code"
                  placeholder="请输入验证码"
                  value={formData.code}
                  onChange={handleChange}
                  className="input-field flex-1"
                />
                <button
                  type="button"
                  onClick={sendCode}
                  disabled={countdown > 0}
                  className="btn-outline whitespace-nowrap disabled:opacity-50"
                >
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </button>
              </div>

              {error && <div className="text-red-500 text-sm text-center">{error}</div>}

              <button onClick={handleStep1} className="w-full btn-primary py-3 text-lg">
                下一步
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="请设置密码（至少6位）"
                  value={formData.password}
                  onChange={handleChange}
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

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="请再次输入密码"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="input-field pl-12"
                />
              </div>

              {error && <div className="text-red-500 text-sm text-center">{error}</div>}

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 btn-outline py-3">
                  上一步
                </button>
                <button onClick={handleStep2} className="flex-1 btn-primary py-3">
                  下一步
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="nickname"
                  placeholder="请输入昵称"
                  value={formData.nickname}
                  onChange={handleChange}
                  className="input-field pl-12"
                />
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">选择性别</p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, gender: 'male' })}
                    className={`flex-1 py-3 rounded-lg border-2 transition-colors ${
                      formData.gender === 'male'
                        ? 'border-blue-500 bg-blue-50 text-blue-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    男
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, gender: 'female' })}
                    className={`flex-1 py-3 rounded-lg border-2 transition-colors ${
                      formData.gender === 'female'
                        ? 'border-pink-500 bg-pink-50 text-pink-600'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    女
                  </button>
                </div>
              </div>

              {error && <div className="text-red-500 text-sm text-center">{error}</div>}

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 btn-outline py-3">
                  上一步
                </button>
                <button 
                  onClick={handleStep3} 
                  disabled={loading}
                  className="flex-1 btn-primary py-3 disabled:opacity-50"
                >
                  {loading ? '注册中...' : '完成注册'}
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 text-center text-sm text-gray-500">
            <span>已有账号？</span>
            <Link to="/login" className="text-primary-500 hover:text-primary-600 ml-1">
              立即登录
            </Link>
          </div>
        </div>

        <p className="text-center text-white/80 text-xs mt-6">
          注册即表示同意《用户协议》和《隐私政策》
        </p>
      </div>
    </div>
  )
}

export default Register
