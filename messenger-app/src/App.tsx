import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginView from './components/LoginView';
import ChannelListView from './components/ChannelListView';
import MessageView from './components/MessageView';
import './App.css';

const App: React.FC = () => {
  const isLoggedIn = !!localStorage.getItem('currentUser');

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/" 
            element={isLoggedIn ? <Navigate to="/channels" /> : <LoginView />} 
          />
          <Route 
            path="/login" 
            element={isLoggedIn ? <Navigate to="/channels" /> : <LoginView />} 
          />
          <Route 
            path="/channels" 
            element={isLoggedIn ? <ChannelListView /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/messages/:channelId" 
            element={isLoggedIn ? <MessageView /> : <Navigate to="/login" />} 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;