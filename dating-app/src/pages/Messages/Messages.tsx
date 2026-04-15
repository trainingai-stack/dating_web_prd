import { useState } from 'react';
import { Search, MoreVertical, Phone, Video, Send, Image, Smile, ArrowLeft, MessageSquare } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { Message } from '../../types';

// Mock message history
const mockMessages: Record<string, Message[]> = {
  'conv-1': [
    { id: 'm1', senderId: 'current-user', receiverId: '1', content: '你好，看到你的资料觉得挺有意思的', type: 'text', timestamp: '14:20', isRead: true },
    { id: 'm2', senderId: '1', receiverId: 'current-user', content: '你好呀，谢谢你的喜欢 😊', type: 'text', timestamp: '14:25', isRead: true },
    { id: 'm3', senderId: '1', receiverId: 'current-user', content: '你也是做IT的吗？', type: 'text', timestamp: '14:26', isRead: false },
    { id: 'm4', senderId: '1', receiverId: 'current-user', content: '我觉得我们可能有共同话题', type: 'text', timestamp: '14:30', isRead: false },
  ],
  'conv-2': [
    { id: 'm5', senderId: 'current-user', receiverId: '2', content: '嗨，最近怎么样？', type: 'text', timestamp: '昨天', isRead: true },
    { id: 'm6', senderId: '2', receiverId: 'current-user', content: '挺好的，工作忙完了终于有时间休息了', type: 'text', timestamp: '昨天', isRead: true },
    { id: 'm7', senderId: 'current-user', receiverId: '2', content: '周末有空一起喝咖啡吗？', type: 'text', timestamp: '10:20', isRead: true },
  ],
  'conv-3': [
    { id: 'm8', senderId: 'current-user', receiverId: '5', content: '你好，我是通过推荐看到你的', type: 'text', timestamp: '前天', isRead: true },
    { id: 'm9', senderId: '5', receiverId: 'current-user', content: '你好呀，很高兴认识你', type: 'text', timestamp: '前天', isRead: true },
    { id: 'm10', senderId: 'current-user', receiverId: '5', content: '看到你是医生，工作一定很辛苦吧', type: 'text', timestamp: '前天', isRead: true },
    { id: 'm11', senderId: '5', receiverId: 'current-user', content: '是啊，有时候确实挺累的，但是能帮助病人康复也很有成就感', type: 'text', timestamp: '前天', isRead: true },
    { id: 'm12', senderId: '5', receiverId: 'current-user', content: '谢谢你的喜欢，我们可以多了解一下~', type: 'text', timestamp: '昨天 18:45', isRead: true },
  ],
};

export default function Messages() {
  const { conversations, activeConversation, setActiveConversation, sendMessage } = useStore();
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const activeConv = conversations.find((c) => c.id === activeConversation);
  const messages = activeConversation ? mockMessages[activeConversation] || [] : [];

  const filteredConversations = conversations.filter(
    (c) =>
      c.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessage.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim() && activeConversation) {
      sendMessage(activeConversation, messageText.trim());
      setMessageText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] bg-gray-50">
      <div className="max-w-7xl mx-auto h-full">
        <div className="flex h-full bg-white rounded-2xl shadow-sm overflow-hidden m-4">
          {/* Conversations List */}
          <div className={`w-full md:w-80 border-r border-gray-100 flex flex-col ${activeConversation ? 'hidden md:flex' : 'flex'}`}>
            {/* Header */}
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">消息</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索对话..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length > 0 ? (
                filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConversation(conv.id)}
                    className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors ${
                      activeConversation === conv.id ? 'bg-primary-50' : ''
                    }`}
                  >
                    <div className="relative">
                      <img
                        src={conv.participant.avatar}
                        alt={conv.participant.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {conv.participant.isVip && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                          <span className="text-[10px]">👑</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between mb-0.5">
                        <h4 className="font-semibold text-gray-900 truncate">{conv.participant.name}</h4>
                        <span className="text-xs text-gray-400">{conv.lastMessage.timestamp}</span>
                      </div>
                      <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                        {conv.lastMessage.content}
                      </p>
                    </div>
                    {conv.unreadCount > 0 && (
                      <span className="w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </button>
                ))
              ) : (
                <div className="p-8 text-center">
                  <p className="text-gray-500">暂无消息</p>
                </div>
              )}
            </div>
          </div>

          {/* Chat Area */}
          {activeConv ? (
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveConversation(null)}
                    className="md:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <img
                    src={activeConv.participant.avatar}
                    alt={activeConv.participant.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{activeConv.participant.name}</h3>
                    <p className="text-xs text-gray-500">{activeConv.participant.lastActive}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => {
                  const isMe = msg.senderId === 'current-user';
                  const showAvatar = index === 0 || messages[index - 1].senderId !== msg.senderId;

                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}
                    >
                      {showAvatar && !isMe ? (
                        <img
                          src={activeConv.participant.avatar}
                          alt={activeConv.participant.name}
                          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                        />
                      ) : (
                        !isMe && <div className="w-8 flex-shrink-0" />
                      )}
                      <div
                        className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
                          isMe
                            ? 'bg-primary-500 text-white rounded-br-md'
                            : 'bg-gray-100 text-gray-900 rounded-bl-md'
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                        <span className={`text-xs mt-1 block ${isMe ? 'text-primary-100' : 'text-gray-400'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                    <Image className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
                    <Smile className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    placeholder="输入消息..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 px-4 py-2 bg-gray-50 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-100"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!messageText.trim()}
                    className="p-3 bg-primary-500 text-white rounded-full hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">选择一个对话开始聊天</h3>
                <p className="text-gray-500">从左侧列表选择一个联系人</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
