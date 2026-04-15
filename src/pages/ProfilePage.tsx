import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, Check, ChevronRight, MapPin, Briefcase, GraduationCap, Ruler, DollarSign, Heart, Edit3 } from 'lucide-react'
import { useApp } from '../context/AppContext'

const ProfilePage = () => {
  const navigate = useNavigate()
  const { state } = useApp()
  const { currentUser } = state

  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: currentUser.name,
    age: currentUser.age,
    occupation: currentUser.occupation,
    location: currentUser.location,
    introduction: currentUser.introduction,
    height: currentUser.height,
    education: currentUser.education,
    salary: currentUser.salary,
  })

  const handleSave = () => {
    setIsEditing(false)
    alert('资料已更新！')
  }

  const sections = [
    { icon: Briefcase, label: '职业', value: profile.occupation, key: 'occupation', type: 'text' },
    { icon: MapPin, label: '所在地', value: profile.location, key: 'location', type: 'text' },
    { icon: GraduationCap, label: '学历', value: profile.education, key: 'education', type: 'select', options: ['大专', '本科', '硕士', '博士'] },
    { icon: Ruler, label: '身高', value: `${profile.height}cm`, key: 'height', type: 'number' },
    { icon: DollarSign, label: '月薪', value: profile.salary, key: 'salary', type: 'select', options: ['10k以下', '10-20k', '20-30k', '30-50k', '50-80k', '80k以上'] },
  ]

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50">
      <div className="gradient-bg text-white px-5 pt-12 pb-8">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold">我的资料</h1>
          <button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"
          >
            {isEditing ? <Check size={20} /> : <Edit3 size={20} />}
          </button>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/30">
              <img src={currentUser.avatar} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
              <Camera size={16} className="text-primary-500" />
            </button>
          </div>

          {isEditing ? (
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="mt-4 bg-transparent border-b border-white/50 text-center text-xl font-bold outline-none"
            />
          ) : (
            <h2 className="mt-4 text-xl font-bold">{profile.name}, {profile.age}岁</h2>
          )}

          <div className="flex items-center gap-2 mt-2 text-white/80">
            <span>ID: {currentUser.id}</span>
            <span className="w-1 h-1 bg-white/50 rounded-full" />
            {currentUser.verified && (
              <span className="flex items-center gap-1">
                <Check size={12} /> 已认证
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 -mt-4">
        <div className="bg-white rounded-2xl card-shadow p-5">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Heart size={18} className="text-primary-500" />
            自我介绍
          </h3>
          {isEditing ? (
            <textarea
              value={profile.introduction}
              onChange={(e) => setProfile({ ...profile, introduction: e.target.value })}
              className="w-full text-gray-600 text-sm leading-relaxed outline-none resize-none h-24"
            />
          ) : (
            <p className="text-gray-600 text-sm leading-relaxed">{profile.introduction}</p>
          )}
        </div>
      </div>

      <div className="px-5 mt-5">
        <div className="bg-white rounded-2xl card-shadow overflow-hidden">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`flex items-center p-4 ${index !== sections.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center mr-4">
                <section.icon size={20} className="text-primary-500" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-500">{section.label}</div>
                {isEditing ? (
                  section.type === 'select' ? (
                    <select
                      value={profile[section.key as keyof typeof profile]}
                      onChange={(e) => setProfile({ ...profile, [section.key]: e.target.value })}
                      className="text-gray-800 font-medium outline-none bg-transparent w-full"
                    >
                      {section.options?.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={section.type}
                      value={profile[section.key as keyof typeof profile]}
                      onChange={(e) => setProfile({ ...profile, [section.key]: e.target.value })}
                      className="text-gray-800 font-medium outline-none bg-transparent w-full"
                    />
                  )
                ) : (
                  <div className="text-gray-800 font-medium">{section.value}</div>
                )}
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mt-5 mb-6">
        <div className="bg-white rounded-2xl card-shadow p-5">
          <h3 className="font-bold text-gray-800 mb-4">我的照片</h3>
          <div className="grid grid-cols-3 gap-3">
            {currentUser.photos.map((photo, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden">
                <img src={photo} alt={`photo-${index}`} className="w-full h-full object-cover" />
                {isEditing && (
                  <button className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow">
                    <Camera size={12} className="text-gray-600" />
                  </button>
                )}
              </div>
            ))}
            {isEditing && (
              <div className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center">
                <Camera size={24} className="text-gray-400" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 mt-5 mb-6">
        <div className="bg-white rounded-2xl card-shadow p-5">
          <h3 className="font-bold text-gray-800 mb-4">兴趣爱好</h3>
          <div className="flex flex-wrap gap-2">
            {currentUser.interests.map((interest, i) => (
              <span
                key={i}
                className="bg-primary-50 text-primary-600 px-4 py-2 rounded-full text-sm font-medium"
              >
                {interest}
              </span>
            ))}
            {isEditing && (
              <button className="border-2 border-dashed border-gray-200 text-gray-400 px-4 py-2 rounded-full text-sm">
                + 添加
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
