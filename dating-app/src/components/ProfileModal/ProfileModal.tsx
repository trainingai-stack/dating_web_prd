import { useState } from 'react';
import { X, Heart, MessageCircle, MapPin, Briefcase, GraduationCap, Ruler, Banknote, Clock, BadgeCheck, Crown, Camera, Music, BookOpen, Dumbbell, Palette } from 'lucide-react';
import { useStore } from '../../store/useStore';
import DateInvitationModal from '../DateInvitationModal/DateInvitationModal';

const hobbyIcons: Record<string, typeof Camera> = {
  '摄影': Camera,
  '音乐': Music,
  '阅读': BookOpen,
  '运动': Dumbbell,
  '画画': Palette,
};

export default function ProfileModal() {
  const { selectedProfile, setSelectedProfile, isLiked, toggleLike, setActiveTab, setActiveConversation } = useStore();
  const [showDateModal, setShowDateModal] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  if (!selectedProfile) return null;

  const liked = isLiked(selectedProfile.id);

  const handleClose = () => {
    setSelectedProfile(null);
    setCurrentPhotoIndex(0);
  };

  const handleLike = () => {
    toggleLike(selectedProfile.id);
  };

  const handleChat = () => {
    setSelectedProfile(null);
    setActiveConversation(`conv-${selectedProfile.id}`);
    setActiveTab('messages');
  };

  const handleDate = () => {
    setShowDateModal(true);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        />

        {/* Modal */}
        <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden animate-float">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
            {/* Left: Photos */}
            <div className="relative w-full md:w-2/5 h-64 md:h-auto bg-gray-100">
              <img
                src={selectedProfile.photos[currentPhotoIndex] || selectedProfile.avatar}
                alt={selectedProfile.name}
                className="w-full h-full object-cover"
              />
              
              {/* Photo Navigation */}
              {selectedProfile.photos.length > 1 && (
                <>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {selectedProfile.photos.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPhotoIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentPhotoIndex
                            ? 'bg-white w-6'
                            : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <button
                    onClick={() => setCurrentPhotoIndex((prev) => (prev > 0 ? prev - 1 : selectedProfile.photos.length - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center"
                  >
                    ‹
                  </button>
                  <button
                    onClick={() => setCurrentPhotoIndex((prev) => (prev < selectedProfile.photos.length - 1 ? prev + 1 : 0))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center"
                  >
                    ›
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {selectedProfile.isVip && (
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-lg">
                    <Crown className="w-4 h-4" />
                    VIP会员
                  </div>
                )}
                {selectedProfile.isVerified && (
                  <div className="bg-blue-500 text-white px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-lg">
                    <BadgeCheck className="w-4 h-4" />
                    实名认证
                  </div>
                )}
              </div>
            </div>

            {/* Right: Info */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {selectedProfile.name}
                    <span className="text-lg text-gray-500 font-normal ml-3">
                      {selectedProfile.age}岁
                    </span>
                  </h2>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{selectedProfile.lastActive}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleLike}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                    liked
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-7 h-7 ${liked ? 'fill-current animate-heart-beat' : ''}`} />
                </button>
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">居住地</p>
                    <p className="font-medium text-gray-900">{selectedProfile.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Briefcase className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">职业</p>
                    <p className="font-medium text-gray-900">{selectedProfile.occupation}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <GraduationCap className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">学历</p>
                    <p className="font-medium text-gray-900">{selectedProfile.education}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Ruler className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-500">身高</p>
                    <p className="font-medium text-gray-900">{selectedProfile.height}cm</p>
                  </div>
                </div>
              </div>

              {/* Income */}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-6">
                <Banknote className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500">年收入</p>
                  <p className="font-medium text-gray-900">{selectedProfile.income}</p>
                </div>
              </div>

              {/* Bio */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">个人简介</h3>
                <p className="text-gray-600 leading-relaxed">{selectedProfile.bio}</p>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">个性标签</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfile.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hobbies */}
              {'hobbies' in selectedProfile && selectedProfile.hobbies && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">兴趣爱好</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProfile.hobbies.map((hobby) => {
                      const Icon = hobbyIcons[hobby] || Camera;
                      return (
                        <div
                          key={hobby}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl"
                        >
                          <Icon className="w-4 h-4 text-secondary-500" />
                          <span className="text-sm text-gray-700">{hobby}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Expectations */}
              {'expectations' in selectedProfile && selectedProfile.expectations && (
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-900 mb-3">择偶期望</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedProfile.expectations}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleChat}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  发消息
                </button>
                <button
                  onClick={handleDate}
                  className="flex-1 btn-secondary flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  约见面
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Date Invitation Modal */}
      {showDateModal && (
        <DateInvitationModal
          targetUser={selectedProfile}
          onClose={() => setShowDateModal(false)}
        />
      )}
    </>
  );
}
