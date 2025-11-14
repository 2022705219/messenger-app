import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Message, Channel } from '../types/declarations';
import './MessageView.css';

interface MessageViewProps {
  currentUser: string;
}

const MessageView: React.FC<MessageViewProps> = ({ currentUser }) => {
  const { channelId } = useParams<{ channelId: string }>();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [channel, setChannel] = useState<Channel | null>(null);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const fetchData = async () => {
      if (!channelId) {
        navigate('/channels');
        return;
      }

      try {
        setLoading(true);
        
        // 模拟API调用获取频道信息和消息
        const mockChannel: Channel = { 
          id: parseInt(channelId), 
          name: `Channel ${channelId}` 
        };

        // 根据频道ID生成不同的消息数据
        const mockMessages: Message[] = generateMockMessages(parseInt(channelId), currentUser);

        await new Promise(resolve => setTimeout(resolve, 800));
        
        setChannel(mockChannel);
        setMessages(mockMessages);
      } catch (error) {
        console.error('获取数据失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [channelId, currentUser, navigate]);

  const generateMockMessages = (channelId: number, currentUser: string): Message[] => {
    const users = ['Alice', 'Bob', 'Charlie', 'David', 'Eva', 'Frank'];
    const otherUsers = users.filter(user => user !== currentUser);
    
    const baseMessages = [
      {
        id: 1,
        channelId: channelId,
        userId: otherUsers[0] ? users.indexOf(otherUsers[0]) : 1,
        username: otherUsers[0] || 'Alice',
        text: getWelcomeMessage(channelId),
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        isOwn: false
      },
      {
        id: 2,
        channelId: channelId,
        userId: otherUsers[1] ? users.indexOf(otherUsers[1]) : 2,
        username: otherUsers[1] || 'Bob',
        text: '这个频道看起来很棒！大家最近怎么样？',
        timestamp: new Date(Date.now() - 3000000).toISOString(),
        isOwn: false
      },
      {
        id: 3,
        channelId: channelId,
        userId: users.indexOf(currentUser),
        username: currentUser,
        text: '大家好！很高兴加入这个频道。',
        timestamp: new Date(Date.now() - 2400000).toISOString(),
        isOwn: true
      },
      {
        id: 4,
        channelId: channelId,
        userId: otherUsers[2] ? users.indexOf(otherUsers[2]) : 3,
        username: otherUsers[2] || 'Charlie',
        text: `欢迎${currentUser}！我们正在讨论项目进展。`,
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        isOwn: false
      }
    ];

    return baseMessages;
  };

  const getWelcomeMessage = (channelId: number): string => {
    const messages = [
      '欢迎来到我们的聊天频道！',
      '大家好，欢迎新成员加入！',
      '这个频道用于项目讨论和协作。',
      '欢迎各位，请随意交流！',
      '很高兴在这里见到大家！'
    ];
    return messages[channelId % messages.length];
  };

  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '刚刚';
    if (diffMins < 60) return `${diffMins}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays < 7) return `${diffDays}天前`;
    
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !channelId) return;

    setIsSending(true);
    const messageText = newMessage.trim();

    try {
      // 模拟发送消息的API调用
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const newMessageObj: Message = {
        id: messages.length + 1,
        channelId: parseInt(channelId),
        userId: 0, // 当前用户ID
        username: currentUser,
        text: messageText,
        timestamp: new Date().toISOString(),
        isOwn: true
      };

      setMessages(prev => [...prev, newMessageObj]);
      setNewMessage('');
    } catch (error) {
      console.error('发送消息失败:', error);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-large"></div>
        <p>加载消息中...</p>
      </div>
    );
  }

  if (!channel) {
    return (
      <div className="error-container">
        <div className="error-content">
          <h2>频道未找到</h2>
          <p>请返回频道列表重新选择</p>
          <button onClick={() => navigate('/channels')} className="back-button">
            ← 返回频道列表
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="message-container">
      {/* 频道头部 */}
      <header className="message-header">
        <button 
          onClick={() => navigate('/channels')} 
          className="back-button"
          aria-label="返回频道列表"
        >
          <span className="back-arrow">←</span>
          返回
        </button>
        
        <div className="channel-info">
          <div className="channel-avatar-small">
            {channel.name.substring(0, 2).toUpperCase()}
          </div>
          <div className="channel-details">
            <h1 className="channel-title">{channel.name}</h1>
            <span className="online-status">● 在线 42 成员</span>
          </div>
        </div>
        
        <div className="user-info">
          <span className="user-avatar-small">{currentUser.charAt(0)}</span>
          <span className="user-name">{currentUser}</span>
        </div>
      </header>

      {/* 消息列表 */}
      <div className="messages-list">
        <div className="welcome-banner">
          <div className="welcome-icon">💬</div>
          <h3>欢迎来到 {channel.name}</h3>
          <p>这是对话开始的地方</p>
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.isOwn ? 'own-message' : 'other-message'}`}
          >
            {!message.isOwn && (
              <div className="message-avatar">
                {message.username.charAt(0)}
              </div>
            )}
            
            <div className="message-content">
              {!message.isOwn && (
                <div className="message-sender">{message.username}</div>
              )}
              
              <div className="message-bubble">
                <div className="message-text">{message.text}</div>
                <div className="message-time">
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>

            {message.isOwn && (
              <div className="message-status">
                <span className="status-delivered">✓✓</span>
              </div>
            )}
          </div>
        ))}
        
        <div ref={messagesEndRef} />
      </div>

      {/* 消息输入框 */}
      <footer className="message-input-container">
        <form onSubmit={handleSendMessage} className="message-form">
          <div className="input-wrapper">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入消息..."
              disabled={isSending}
              className="message-input"
              maxLength={500}
            />
            <div className="input-actions">
              <span className="char-count">{newMessage.length}/500</span>
              <button 
                type="submit" 
                disabled={!newMessage.trim() || isSending}
                className="send-button"
              >
                {isSending ? (
                  <span className="sending-spinner"></span>
                ) : (
                  '发送'
                )}
              </button>
            </div>
          </div>
        </form>
      </footer>
    </div>
  );
};

export default MessageView;