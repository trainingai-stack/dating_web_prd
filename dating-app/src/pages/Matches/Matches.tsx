import { useState } from 'react';
import { Heart, Users, Clock, X, Check, Calendar } from 'lucide-react';
import { useStore } from '../../store/useStore';
import UserCard from '../../components/UserCard/UserCard';
// ProfileModal is handled globally in App.tsx
import { userProfiles, mockDateInvitations, mockUsers } from '../../data/mockData';

export default function Matches() {
  const { likedUsers, matches, respondToInvitation } = useStore();
  const [activeTab, setActiveTab] = useState<'likes' | 'mutual' | 'invitations'>('likes');
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const likedProfiles = mockUsers.filter((u) => likedUsers.includes(u.id));
  const matchedProfiles = mockUsers.filter((u) => 
    matches.some((m) => m.targetUserId === u.id && m.status === 'matched')
  );

  const pendingInvitations = mockDateInvitations.filter(
    (inv) => inv.receiverId === 'current-user' && inv.status === 'pending'
  );

  const handleProfileClick = (userId: string) => {
    setSelectedProfile(userId);
  };

  const handleRespondInvitation = (invitationId: string, accept: boolean) => {
    respondToInvitation(invitationId, accept);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">我的心动</h1>
          
          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-100">
            <button
              onClick={() => setActiveTab('likes')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'likes'
                  ? 'text-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                我喜欢
                <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                  {likedProfiles.length}
                </span>
              </span>
              {activeTab === 'likes' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-full" />
              )}
            </button>
            
            <button
              onClick={() => setActiveTab('mutual')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'mutual'
                  ? 'text-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                互相喜欢
                <span className="bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full text-xs">
                  {matchedProfiles.length}
                </span>
              </span>
              {activeTab === 'mutual' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-full" />
              )}
            </button>
            
            <button
              onClick={() => setActiveTab('invitations')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'invitations'
                  ? 'text-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                约见邀请
                {pendingInvitations.length > 0 && (
                  <span className="bg-red-500 text-white px-2 py-0.5 rounded-full text-xs">
                    {pendingInvitations.length}
                  </span>
                )}
              </span>
              {activeTab === 'invitations' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-full" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'likes' && (
          <>
            {likedProfiles.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {likedProfiles.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    onClick={() => handleProfileClick(user.id)}
                    variant="compact"
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">还没有喜欢的人</h3>
                <p className="text-gray-500 mb-6">去相亲广场发现更多优质单身吧</p>
                <button 
                  onClick={() => useStore.getState().setActiveTab('square')}
                  className="btn-primary"
                >
                  去发现
                </button>
              </div>
            )}
          </>
        )}

        {activeTab === 'mutual' && (
          <>
            {matchedProfiles.length > 0 ? (
              <div className="space-y-4">
                {matchedProfiles.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => handleProfileClick(user.id)}
                    className="card card-hover cursor-pointer p-4 flex items-center gap-4"
                  >
                    <div className="relative">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-20 h-20 rounded-2xl object-cover"
                      />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                        <Heart className="w-4 h-4 text-white fill-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-gray-900">{user.name}</h3>
                        <span className="text-gray-500">{user.age}岁 · {user.location}</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{user.occupation}</p>
                      <p className="text-gray-500 text-sm">{user.bio}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          useStore.getState().setActiveConversation(`conv-${user.id}`);
                          useStore.getState().setActiveTab('messages');
                        }}
                        className="btn-primary text-sm py-2 px-4"
                      >
                        发消息
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">还没有互相喜欢的人</h3>
                <p className="text-gray-500 mb-6">多给心仪的人点赞，增加配对机会</p>
                <button 
                  onClick={() => useStore.getState().setActiveTab('square')}
                  className="btn-primary"
                >
                  去发现
                </button>
              </div>
            )}
          </>
        )}

        {activeTab === 'invitations' && (
          <>
            {mockDateInvitations.length > 0 ? (
              <div className="space-y-4">
                {mockDateInvitations.map((invitation) => {
                  const sender = mockUsers.find((u) => u.id === invitation.senderId);
                  const receiver = mockUsers.find((u) => u.id === invitation.receiverId);
                  const isReceived = invitation.receiverId === 'current-user';
                  const otherUser = isReceived ? sender : receiver;

                  if (!otherUser) return null;

                  return (
                    <div key={invitation.id} className="card p-6">
                      <div className="flex items-start gap-4">
                        <img
                          src={otherUser.avatar}
                          alt={otherUser.name}
                          className="w-16 h-16 rounded-2xl object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-gray-900">{otherUser.name}</h4>
                            <span className="text-sm text-gray-500">
                              {isReceived ? '邀请你' : '你邀请'}约会
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {invitation.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {invitation.time}
                            </span>
                          </div>
                          <p className="text-gray-700 bg-gray-50 p-3 rounded-xl text-sm">
                            {invitation.message || `${isReceived ? 'TA' : '你'}想邀请你一起${
                              invitation.type === 'coffee' ? '喝咖啡' :
                              invitation.type === 'dinner' ? '共进晚餐' :
                              invitation.type === 'movie' ? '看电影' : '散步聊天'
                            }`}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          {invitation.status === 'pending' && isReceived ? (
                            <>
                              <span className="badge-primary mb-2">待回复</span>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleRespondInvitation(invitation.id, false)}
                                  className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                                >
                                  <X className="w-5 h-5" />
                                </button>
                                <button
                                  onClick={() => handleRespondInvitation(invitation.id, true)}
                                  className="p-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors"
                                >
                                  <Check className="w-5 h-5" />
                                </button>
                              </div>
                            </>
                          ) : (
                            <span className={`badge ${
                              invitation.status === 'accepted' ? 'bg-green-100 text-green-700' :
                              invitation.status === 'rejected' ? 'bg-gray-100 text-gray-600' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {invitation.status === 'accepted' ? '已接受' :
                               invitation.status === 'rejected' ? '已拒绝' : '待回复'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">暂无约见邀请</h3>
                <p className="text-gray-500">主动向心仪的人发起约见吧</p>
              </div>
            )}
          </>
        )}
      </div>

    </div>
  );
}
