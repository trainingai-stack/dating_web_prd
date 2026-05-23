import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Edit2, MapPin, GraduationCap, Briefcase, DollarSign, Check, Settings, LogOut, ChevronRight } from 'lucide-react'
import useStore from '../store/useStore'

function Profile() {
  const navigate = useNavigate()
  const currentUser = useStore(state => state.currentUser)
  const updateProfile = useStore(state => state.updateProfile)
  const logout = useStore(state => state.logout)

  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    nickname: currentUser?.nickname || '',
    bio: currentUser?.bio || '',
    age: currentUser?.age || 25,
    height: currentUser?.height || 170,
    city: currentUser?.city || '',
    education: currentUser?.education || '',
    occupation: currentUser?.occupation || '',
    income: currentUser?.income || ''
  })

  const handleSave = () => {
    updateProfile(formData)
    setEditing(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const interestOptions = [
    '旅行', '摄影', '美食', '电影', '音乐', '阅读', '运动', '健身',
    '游戏', '动漫', '绘画', '手工', '烹饪', '瑜伽', '咖啡', '茶艺'
  ]

  const menuItems = [
    { icon: Settings, label: '账号设置', path: '/settings' },
    { icon: GraduationCap, label: '认证中心', path: '/settings', desc: '提升可信度' },
    { icon: Camera, label: '照片管理', path: '/settings' },
  ]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl overflow-hidden card-shadow">
        <div className="gradient-bg h-32 relative">
          <div className="absolute -bottom-12 left-6">
            <div className="relative">
              <img
                src={currentUser?.avatar}
                alt="avatar"
                className="w-24 h-24 rounded-full border-4 border-white object-cover"
              />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center">
                <Camera className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-16 px-6 pb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-800">{currentUser?.nickname}</h1>
                <div className="flex gap-1">
                  {currentUser?.verified && (
                    <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-xs rounded flex items-center gap-0.5">
                      <Check className="w-3 h-3" />
                      实名
                    </span>
                  )}
                  {currentUser?.photoVerified && (
                    <span className="px-1.5 py-0.5 bg-green-100 text-green-600 text-xs rounded flex items-center gap-0.5">
                      <Check className="w-3 h-3" />
                      照片
                    </span>
                  )}
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-1">
                {currentUser?.gender === 'male' ? '男' : '女'} · {currentUser?.age}岁 · {currentUser?.city}
              </p>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="flex items-center gap-1 text-primary-500 hover:text-primary-600"
            >
              <Edit2 className="w-4 h-4" />
              {editing ? '取消' : '编辑'}
            </button>
          </div>

          {editing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">昵称</label>
                <input
                  type="text"
                  value={formData.nickname}
                  onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">年龄</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">身高(cm)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">城市</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">学历</label>
                  <select
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    className="input-field"
                  >
                    <option value="">请选择</option>
                    <option value="高中">高中</option>
                    <option value="大专">大专</option>
                    <option value="本科">本科</option>
                    <option value="硕士">硕士</option>
                    <option value="博士">博士</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">职业</label>
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">年收入</label>
                <select
                  value={formData.income}
                  onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                  className="input-field"
                >
                  <option value="">请选择</option>
                  <option value="10万以下">10万以下</option>
                  <option value="10-15万">10-15万</option>
                  <option value="15-20万">15-20万</option>
                  <option value="20-30万">20-30万</option>
                  <option value="30-50万">30-50万</option>
                  <option value="50万以上">50万以上</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">自我介绍</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="介绍一下自己吧..."
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none h-24 focus:outline-none focus:border-primary-500"
                />
              </div>

              <button onClick={handleSave} className="w-full btn-primary py-3">
                保存修改
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <GraduationCap className="w-5 h-5 text-gray-400" />
                  <span>{currentUser?.education}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Briefcase className="w-5 h-5 text-gray-400" />
                  <span>{currentUser?.occupation}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="w-5 h-5 text-gray-400" />
                  <span>{currentUser?.income}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span>{currentUser?.district}</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-800 mb-2">自我介绍</h3>
                <p className="text-gray-600">{currentUser?.bio}</p>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-800 mb-2">兴趣爱好</h3>
                <div className="flex flex-wrap gap-2">
                  {currentUser?.interests?.map((interest, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-primary-50 text-primary-600 rounded-full text-sm"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <h3 className="font-medium text-gray-800 mb-3">择偶要求</h3>
                <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                  <div>年龄：{currentUser?.requirements?.ageMin}-{currentUser?.requirements?.ageMax}岁</div>
                  <div>身高：{currentUser?.requirements?.heightMin}-{currentUser?.requirements?.heightMax}cm</div>
                  <div>学历：{currentUser?.requirements?.education}</div>
                  <div>地区：{currentUser?.requirements?.city}</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl card-shadow overflow-hidden">
        {menuItems.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.path)}
            className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
          >
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <item.icon className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-800">{item.label}</div>
              {item.desc && <div className="text-sm text-gray-500">{item.desc}</div>}
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        ))}
      </div>

      <button
        onClick={handleLogout}
        className="w-full py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
      >
        退出登录
      </button>
    </div>
  )
}

export default Profile
