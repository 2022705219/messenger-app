import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Channel } from '../types/declarations';
import './ChannelListView.css';

interface ChannelListViewProps {
  currentUser: string;
  onLogout?: () => void;
}

const ChannelListView: React.FC<ChannelListViewProps> = ({ currentUser, onLogout }) => {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        // 模拟API调用获取频道列表
        const mockChannels: Channel[] = [
          { id: 1, name: 'General Chat', lastMessage: 'Welcome everyone!', unreadCount: 3 },
          { id: 2, name: 'Random Discussions', lastMessage: 'Did you see the latest movie?', unreadCount: 0 },
          { id: 3, name: 'Tech Support', lastMessage: 'How to fix the routing issue?', unreadCount: 7 },
          { id: 4, name: 'Project Updates', lastMessage: 'Meeting at 3 PM tomorrow', unreadCount: 1 },
          { id: 5, name: 'Study Group', lastMessage: 'Assignment due next week', unreadCount: 0 },
          { id: 6, name: 'Social Events', lastMessage: 'Party this Friday!', unreadCount: 12 }
        ];
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        setChannels(mockChannels);
      } catch (error) {
        console.error('获取频道列表失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChannels();
  }, []);

  const getChannelInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getChannelColor = (id: number): string => {
    const colors = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    ];
    return colors[id % colors.length];
  };

  const filteredChannels = channels.filter(channel =>
    channel.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-large"></div>
        <p>加载频道中...</p>
      </div>
    );
  }

  return (
    <div className="channel-list-container">
      <header className="channel-header">
        <div className="header-content">
          <h1>💬 消息频道</h1>
          <div className="header-actions">
            <div className="user-info">
              <span className="user-avatar">{currentUser.charAt(0)}</span>
              <span className="user-name">{currentUser}</span>
            </div>
            <button onClick={handleLogout} className="logout-button">
              退出
            </button>
          </div>
        </div>
        
        <div className="search-container">
          <input
            type="text"
            placeholder="搜索频道..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
      </header>
      
      <div className="channels-section">
        <h2 className="section-title">所有频道 ({filteredChannels.length})</h2>
        
        {filteredChannels.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>未找到频道</h3>
            <p>尝试调整搜索关键词</p>
          </div>
        ) : (
          <div className="channels-grid">
            {filteredChannels.map(channel => (
              <Link 
                key={channel.id} 
                to={`/channels/${channel.id}`} 
                className="channel-card"
              >
                <div 
                  className="channel-avatar"
                  style={{ background: getChannelColor(channel.id) }}
                >
                  {getChannelInitials(channel.name)}
                </div>
                
                <div className="channel-content">
                  <div className="channel-header">
                    <h3 className="channel-name">{channel.name}</h3>
                    {channel.unreadCount && channel.unreadCount > 0 && (
                      <span className="unread-badge">{channel.unreadCount}</span>
                    )}
                  </div>
                  
                  {channel.lastMessage && (
                    <p className="channel-last-message">{channel.lastMessage}</p>
                  )}
                  
                  <div className="channel-meta">
                    <span className="channel-id">#{channel.id}</span>
                    <span className="channel-members">42 成员</span>
                  </div>
                </div>
                
                <div className="channel-arrow">→</div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChannelListView;