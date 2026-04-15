import { useState } from 'react';
import { Camera, Edit2, MapPin, Briefcase, GraduationCap, Ruler, Heart, Settings, Shield, Crown, ChevronRight, LogOut } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { currentUserProfile } from '../../data/mockData';

export default function Profile() {
  const { currentUser, logout } = useStore();
  const [activeSection, setActiveSection] = useState<'overview' | 'photos' | 'settings'>('overview');
  const [isEditing, setIsEditing] = useState(false);

  if (!currentUser) return null;

  const stats = [
    { label: '被喜欢', value: 128, icon: Heart },
    { label: '互相喜欢', value: 12, icon: Heart },
    { label: '访问量', value: 356, icon: Camera },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      {/* Cover & Avatar */}
      <div className="relative">
        {/* Cover Image */}
        <div className="h-48 md:h-64 bg-gradient-to-r from-primary-400 via-primary-500 to-secondary-500">
          <div className="absolute inset-0 bg-black/10" />
        </div>
        
        {/* Avatar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-20 mb-6 flex flex-col md:flex-row md:items-end gap-4">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-32 h-32 md:w-40 md:h-40 rounded-3xl object-cover border-4 border-white shadow-xl"
              />
              <button className="absolute bottom-2 right-2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-primary-600 transition-colors">
                <Camera className="w-5 h-5" />
              </button>
              {currentUser.isVip && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                  <Crown className="w-4 h-4" />
                  VIP
                </div>
              )}
            </div>
            
            <div className="flex-1 pb-2">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{currentUser.name}</h1>
                <span className="text-lg text-gray-500">{currentUser.age}岁</span>
                {currentUser.isVerified && (
                  <span className="badge-primary flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    已认证
                  </span>
                )}
              </div>
              <p className="text-gray-600">{currentUser.occupation} · {currentUser.location}</p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn-secondary flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                编辑资料
              </button>
              <button className="btn-primary flex items-center gap-2">
                <Crown className="w-4 h-4" />
                升级VIP
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card p-4 text-center">
              <stat.icon className="w-6 h-6 text-primary-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Left: Basic Info */}
          <div className="md:col-span-2 space-y-6">
            {/* About */}
            <div className="card p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">个人简介</h3>
              <p className="text-gray-600 leading-relaxed">{currentUser.bio}</p>
            </div>

            {/* Basic Info */}
            <div className="card p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">基本信息</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">居住地</p>
                    <p className="font-medium text-gray-900">{currentUser.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Briefcase className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">职业</p>
                    <p className="font-medium text-gray-900">{currentUser.occupation}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <GraduationCap className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">学历</p>
                    <p className="font-medium text-gray-900">{currentUser.education}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Ruler className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">身高</p>
                    <p className="font-medium text-gray-900">{currentUser.height}cm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Photos */}
            <div className="card p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">照片墙</h3>
              <div className="grid grid-cols-3 gap-3">
                {currentUser.photos.map((photo, index) => (
                  <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
                    <img
                      src={photo}
                      alt={`Photo ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
                <button className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-colors">
                  <Camera className="w-8 h-8 mb-2" />
                  <span className="text-sm">添加照片</span>
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="card p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">个性标签</h3>
              <div className="flex flex-wrap gap-2">
                {currentUser.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Expectations */}
            <div className="card p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">择偶期望</h3>
              <p className="text-gray-600 leading-relaxed">{currentUserProfile.expectations}</p>
            </div>
          </div>

          {/* Right: Settings & Menu */}
          <div className="space-y-4">
            {/* Menu Items */}
            <div className="card overflow-hidden">
              <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Settings className="w-5 h-5 text-primary-600" />
                  </div>
                  <span className="font-medium text-gray-900">账号设置</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary-100 rounded-xl flex items-center justify-center">
                    <Shield className="w-5 h-5 text-secondary-600" />
                  </div>
                  <span className="font-medium text-gray-900">隐私设置</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <Crown className="w-5 h-5 text-yellow-600" />
                  </div>
                  <span className="font-medium text-gray-900">VIP会员</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* VIP Card */}
            <div className="card p-6 bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Crown className="w-6 h-6" />
                <h3 className="font-bold text-lg">升级VIP</h3>
              </div>
              <p className="text-white/90 text-sm mb-4">
                解锁更多特权：无限喜欢、查看谁喜欢你、优先推荐等
              </p>
              <button className="w-full py-3 bg-white text-orange-500 rounded-xl font-semibold hover:bg-white/90 transition-colors">
                立即升级
              </button>
            </div>

            {/* Logout */}
            <button
              onClick={logout}
              className="w-full p-4 flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">退出登录</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
