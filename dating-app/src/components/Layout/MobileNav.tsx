import { Heart, MessageCircle, User, Compass } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { TabType } from '../../types';

const navItems: { id: TabType; label: string; icon: typeof Heart }[] = [
  { id: 'square', label: '广场', icon: Compass },
  { id: 'matches', label: '心动', icon: Heart },
  { id: 'messages', label: '消息', icon: MessageCircle },
  { id: 'profile', label: '我的', icon: User },
];

export default function MobileNav() {
  const { activeTab, setActiveTab } = useStore();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-2 z-50 safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? 'text-primary-600 bg-primary-50'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon
              className={`w-6 h-6 transition-transform duration-200 ${
                activeTab === item.id ? 'scale-110' : ''
              }`}
            />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
