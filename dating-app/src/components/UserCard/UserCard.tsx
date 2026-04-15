import { Heart, MapPin, Briefcase, GraduationCap, BadgeCheck, Crown } from 'lucide-react';
import type { User } from '../../types';
import { useStore } from '../../store/useStore';

interface UserCardProps {
  user: User;
  onClick?: () => void;
  variant?: 'default' | 'compact' | 'horizontal';
}

export default function UserCard({ user, onClick, variant = 'default' }: UserCardProps) {
  const { isLiked, toggleLike } = useStore();
  const liked = isLiked(user.id);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleLike(user.id);
  };

  if (variant === 'compact') {
    return (
      <div
        onClick={onClick}
        className="card card-hover cursor-pointer group"
      >
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          
          {/* VIP Badge */}
          {user.isVip && (
            <div className="absolute top-2 left-2">
              <Crown className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            </div>
          )}
          
          {/* Like Button */}
          <button
            onClick={handleLike}
            className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
              liked
                ? 'bg-red-500 text-white'
                : 'bg-white/90 text-gray-600 hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
          
          {/* Info */}
          <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-lg">{user.name}</h3>
              {user.isVerified && <BadgeCheck className="w-4 h-4 text-blue-400" />}
            </div>
            <p className="text-sm text-white/80">{user.age}岁 · {user.location}</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div
        onClick={onClick}
        className="card card-hover cursor-pointer flex items-center gap-4 p-4"
      >
        <div className="relative flex-shrink-0">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-2xl object-cover"
          />
          {user.isVip && (
            <Crown className="absolute -top-1 -right-1 w-5 h-5 text-yellow-400 fill-yellow-400" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-lg text-gray-900">{user.name}</h3>
            {user.isVerified && <BadgeCheck className="w-4 h-4 text-blue-500" />}
            <span className="text-gray-500">{user.age}岁</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-2">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {user.location}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5" />
              {user.occupation}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {user.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="badge-primary text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <button
          onClick={handleLike}
          className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
            liked
              ? 'bg-red-500 text-white'
              : 'bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${liked ? 'fill-current animate-heart-beat' : ''}`} />
        </button>
      </div>
    );
  }

  // Default variant
  return (
    <div
      onClick={onClick}
      className="card card-hover cursor-pointer group"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {user.isVip && (
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <Crown className="w-3 h-3" />
              VIP
            </div>
          )}
          {user.isVerified && (
            <div className="bg-blue-500 text-white p-1 rounded-full">
              <BadgeCheck className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
        
        {/* Like Button */}
        <button
          onClick={handleLike}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
            liked
              ? 'bg-red-500 text-white'
              : 'bg-white/95 text-gray-600 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
        </button>
        
        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-bold text-xl">{user.name}</h3>
            <span className="text-lg opacity-90">{user.age}岁</span>
          </div>
          
          <div className="space-y-1.5 text-sm text-white/80 mb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{user.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>{user.occupation}</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>{user.education}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {user.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
