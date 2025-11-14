import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginView.css';

interface LoginViewProps {
  onLogin: (username: string) => void;
  previousUser?: string;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, previousUser }) => {
  const [username, setUsername] = useState(previousUser || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // 清除可能的错误状态
    setError('');
  }, [username]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError('请输入用户名');
      return;
    }

    if (username.trim().length < 2) {
      setError('用户名至少需要2个字符');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // 模拟API验证过程
      await new Promise(resolve => setTimeout(resolve, 800));
      
      if (username.trim().toLowerCase() === 'admin') {
        setError('该用户名不可用');
        setIsLoading(false);
        return;
      }

      onLogin(username.trim());
      navigate('/channels');
    } catch (err) {
      setError('登录失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (demoUser: string) => {
    setUsername(demoUser);
    // 自动触发登录
    setTimeout(() => {
      onLogin(demoUser);
      navigate('/channels');
    }, 100);
  };

  return (
    <div className="login-container">
      <div className="login-background"></div>
      <div className="login-form-wrapper">
        <div className="login-form">
          <div className="login-header">
            <h1>📱 Messenger App</h1>
            <p>连接世界，随时沟通</p>
          </div>
          
          <form onSubmit={handleSubmit} className="login-form-content">
            <div className="input-group">
              <label htmlFor="username" className="input-label">
                用户名
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入您的用户名"
                disabled={isLoading}
                className="username-input"
                autoComplete="username"
              />
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            <button 
              type="submit" 
              className={`login-button ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  登录中...
                </>
              ) : (
                '进入聊天'
              )}
            </button>
          </form>

          <div className="demo-section">
            <p className="demo-label">快速体验</p>
            <div className="demo-buttons">
              <button 
                type="button"
                onClick={() => handleDemoLogin('Alice')}
                className="demo-button"
              >
                👩 Alice
              </button>
              <button 
                type="button"
                onClick={() => handleDemoLogin('Bob')}
                className="demo-button"
              >
                👨 Bob
              </button>
              <button 
                type="button"
                onClick={() => handleDemoLogin('Charlie')}
                className="demo-button"
              >
                👦 Charlie
              </button>
            </div>
          </div>

          <div className="login-footer">
            <p>SRH University Project | Winter 2025/26</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;