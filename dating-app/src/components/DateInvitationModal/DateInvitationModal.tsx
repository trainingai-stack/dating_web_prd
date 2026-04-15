import { useState } from 'react';
import { X, Coffee, UtensilsCrossed, Film, Footprints, Calendar, Clock, MapPin, MessageSquare } from 'lucide-react';
import type { User } from '../../types';
import { useStore } from '../../store/useStore';

interface DateInvitationModalProps {
  targetUser: User;
  onClose: () => void;
}

const dateTypes = [
  { id: 'coffee', label: '喝咖啡', icon: Coffee, desc: '轻松愉快的下午茶时光' },
  { id: 'dinner', label: '共进晚餐', icon: UtensilsCrossed, desc: '浪漫的晚餐约会' },
  { id: 'movie', label: '看电影', icon: Film, desc: '一起享受视听盛宴' },
  { id: 'walk', label: '散步聊天', icon: Footprints, desc: '悠闲的漫步时光' },
];

export default function DateInvitationModal({ targetUser, onClose }: DateInvitationModalProps) {
  const { sendDateInvitation, currentUser } = useStore();
  const [selectedType, setSelectedType] = useState('coffee');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (currentUser) {
      sendDateInvitation({
        senderId: currentUser.id,
        receiverId: targetUser.id,
        type: selectedType as any,
        date,
        time,
        location,
        message,
      });
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">邀请已发送!</h3>
          <p className="text-gray-600 mb-6">
            已向 {targetUser.name} 发送约见邀请，请耐心等待回复~
          </p>
          <button onClick={onClose} className="btn-primary w-full">
            知道了
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold">发起约见邀请</h3>
              <p className="text-white/80 text-sm mt-1">向 {targetUser.name} 发出约会邀请</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {step === 1 && (
            <>
              <h4 className="font-semibold text-gray-900 mb-4">选择约会类型</h4>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {dateTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`p-4 rounded-2xl border-2 transition-all text-left ${
                        selectedType === type.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-100 hover:border-primary-200'
                      }`}
                    >
                      <Icon className={`w-8 h-8 mb-2 ${selectedType === type.id ? 'text-primary-500' : 'text-gray-400'}`} />
                      <p className={`font-semibold ${selectedType === type.id ? 'text-primary-700' : 'text-gray-900'}`}>
                        {type.label}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{type.desc}</p>
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setStep(2)}
                className="btn-primary w-full"
              >
                下一步
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4" />
                    选择日期
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input-field"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4" />
                    选择时间
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4" />
                    约会地点
                  </label>
                  <input
                    type="text"
                    placeholder="例如：星巴克(国贸店)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <MessageSquare className="w-4 h-4" />
                    留言 (可选)
                  </label>
                  <textarea
                    placeholder="写点什么，让对方更了解你的诚意..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="input-field min-h-[100px] resize-none"
                    maxLength={200}
                  />
                  <p className="text-xs text-gray-400 text-right mt-1">{message.length}/200</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 btn-secondary"
                >
                  上一步
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!date || !time || !location}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  发送邀请
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
