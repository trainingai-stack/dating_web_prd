import { useState } from 'react';
import { Search, SlidersHorizontal, MapPin, X, ChevronDown } from 'lucide-react';
import UserCard from '../../components/UserCard/UserCard';
import ProfileModal from '../../components/ProfileModal/ProfileModal';
import { useStore } from '../../store/useStore';
import type { Profile } from '../../types';
import { userProfiles } from '../../data/mockData';

const locations = ['全部', '北京', '上海', '深圳', '杭州', '广州'];
const ages = ['全部', '20-25岁', '26-30岁', '31-35岁', '35岁以上'];
const educations = ['全部', '本科', '硕士', '博士'];

export default function Square() {
  const { filteredUsers, searchQuery, setSearchQuery, setSelectedProfile } = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('全部');
  const [selectedAge, setSelectedAge] = useState('全部');
  const [selectedEducation, setSelectedEducation] = useState('全部');

  const handleUserClick = (userId: string) => {
    const profile = userProfiles.find((p) => p.id === userId);
    if (profile) {
      setSelectedProfile(profile);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/50 to-white pb-20 md:pb-0">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-500 via-primary-600 to-secondary-500 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              发现你的缘分
            </h1>
            <p className="text-primary-100 text-lg max-w-2xl mx-auto">
              在这里，遇见那个懂你的人，开启美好的爱情故事
            </p>
            
            {/* Search Bar */}
            <div className="mt-8 max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索昵称、职业、标签..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-900 placeholder-gray-400 shadow-xl focus:outline-none focus:ring-4 focus:ring-white/30"
                />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <SlidersHorizontal className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap items-center gap-4">
              {/* Location Filter */}
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm focus:outline-none focus:border-primary-400 cursor-pointer"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc === '全部' ? '全部地区' : loc}
                    </option>
                  ))}
                </select>
                <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Age Filter */}
              <div className="relative">
                <select
                  value={selectedAge}
                  onChange={(e) => setSelectedAge(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm focus:outline-none focus:border-primary-400 cursor-pointer"
                >
                  {ages.map((age) => (
                    <option key={age} value={age}>{age}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              {/* Education Filter */}
              <div className="relative">
                <select
                  value={selectedEducation}
                  onChange={(e) => setSelectedEducation(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm focus:outline-none focus:border-primary-400 cursor-pointer"
                >
                  {educations.map((edu) => (
                    <option key={edu} value={edu}>
                      {edu === '全部' ? '全部学历' : edu}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              <button
                onClick={() => {
                  setSelectedLocation('全部');
                  setSelectedAge('全部');
                  setSelectedEducation('全部');
                  setSearchQuery('');
                }}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors"
              >
                <X className="w-4 h-4" />
                清除筛选
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            为你找到 <span className="font-bold text-primary-600">{filteredUsers.length}</span> 位优质单身
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>排序：</span>
            <select className="bg-transparent font-medium text-gray-900 cursor-pointer focus:outline-none">
              <option>推荐优先</option>
              <option>最近活跃</option>
              <option>最新注册</option>
            </select>
          </div>
        </div>
      </div>

      {/* User Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onClick={() => handleUserClick(user.id)}
                variant="default"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              没有找到符合条件的人
            </h3>
            <p className="text-gray-500">
              试试调整筛选条件，或者稍后再来看看
            </p>
          </div>
        )}
      </div>

      {/* Profile Modal */}
      <ProfileModal />
    </div>
  );
}
