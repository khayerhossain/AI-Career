'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Calendar, 
  MessageCircle, 
  LogOut, 
  User,
  Plus,
  Edit,
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, logout, isAuthenticated } = useAuth();
  const [stats, setStats] = useState({
    resumes: 0,
    studyPlans: 0,
    chatMessages: 0,
  });
  const [recentActivity, setRecentActivity] = useState({
    resumes: [],
    studyPlans: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = '/';
      return;
    }
    loadDashboardData();
  }, [isAuthenticated]);

  const loadDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/dashboard/stats', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
        setRecentActivity(data.recentActivity);
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const sendChatMessage = async () => {
    if (!chatMessage.trim()) return;

    const token = localStorage.getItem('token');
    const userMessage = chatMessage;
    setChatMessage('');

    // Add user message to chat
    setChatMessages(prev => [...prev, { type: 'user', message: userMessage }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ message: userMessage, category: 'general' }),
      });

      if (response.ok) {
        const data = await response.json();
        setChatMessages(prev => [...prev, { type: 'ai', message: data.response }]);
      } else {
        setChatMessages(prev => [...prev, { 
          type: 'ai', 
          message: 'Sorry, I encountered an error. Please try again.' 
        }]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages(prev => [...prev, { 
        type: 'ai', 
        message: 'Sorry, I encountered an error. Please try again.' 
      }]);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                <User className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">AI Career Assistant</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700 flex items-center"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-gray-600">Here's your activity overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Resumes Created</p>
                <p className="text-3xl font-bold text-blue-600">{stats.resumes}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Study Plans</p>
                <p className="text-3xl font-bold text-green-600">{stats.studyPlans}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">AI Conversations</p>
                <p className="text-3xl font-bold text-purple-600">{stats.chatMessages}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <MessageCircle className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <a href="/resume-builder" className="block p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                <div className="flex items-center">
                  <FileText className="w-6 h-6 text-blue-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Create Resume</h4>
                    <p className="text-sm text-gray-600">Build a professional resume with AI</p>
                  </div>
                </div>
              </a>

              <a href="/study-helper" className="block p-4 bg-green-50 rounded-lg hover:bg-green-100 transition">
                <div className="flex items-center">
                  <Calendar className="w-6 h-6 text-green-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Plan Your Studies</h4>
                    <p className="text-sm text-gray-600">Generate personalized study schedule</p>
                  </div>
                </div>
              </a>

              <a href="/my-files" className="block p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition">
                <div className="flex items-center">
                  <FileText className="w-6 h-6 text-purple-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">My Files</h4>
                    <p className="text-sm text-gray-600">View all saved resumes and plans</p>
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* AI Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">AI Career Chat</h3>
            <div className="h-64 overflow-y-auto mb-4 space-y-3 bg-gray-50 p-4 rounded-lg">
              {chatMessages.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2" />
                  <p>Ask me anything about your career or studies!</p>
                </div>
              ) : (
                chatMessages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`rounded-lg px-4 py-2 max-w-xs ${
                      msg.type === 'user' 
                        ? 'bg-primary-600 text-white' 
                        : 'bg-gray-200 text-gray-900'
                    }`}>
                      {msg.message}
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                onClick={sendChatMessage}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.resumes.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 text-gray-700">Recent Resumes</h4>
                {recentActivity.resumes.map((resume) => (
                  <div key={resume.id} className="flex items-center justify-between p-3 bg-gray-50 rounded mb-2">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <p className="font-medium">{resume.title}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(resume.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <a href={`/resume-builder?id=${resume.id}`} className="text-blue-600 hover:text-blue-700">
                      <Edit className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            )}

            {recentActivity.studyPlans.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 text-gray-700">Recent Study Plans</h4>
                {recentActivity.studyPlans.map((plan) => (
                  <div key={plan.id} className="flex items-center justify-between p-3 bg-gray-50 rounded mb-2">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <p className="font-medium">{plan.title}</p>
                        <p className="text-sm text-gray-500">
                          Progress: {plan.progress}%
                        </p>
                      </div>
                    </div>
                    <a href={`/study-helper?id=${plan.id}`} className="text-green-600 hover:text-green-700">
                      <Edit className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            )}

            {recentActivity.resumes.length === 0 && recentActivity.studyPlans.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                <TrendingUp className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>No recent activity. Start by creating a resume or study plan!</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

