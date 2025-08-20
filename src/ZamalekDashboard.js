import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity, MessageCircle, Heart, Users, TrendingUp, AlertTriangle, CheckCircle, Clock, Target, Zap, RefreshCw } from 'lucide-react';
import { dashboardAPI } from './supabaseApi';

const ZamalekDashboard = () => {
  const [stats, setStats] = useState({
    daily: { tweets: 0, replies: 0, engagement: 0, followers: 0 },
    weekly: [],
    contentTypes: [],
    systemHealth: { uptime: 99.2, apiUsage: 67, errors: 2 },
    recentActivity: [],
    topFans: []
  });
  
  const [isLive, setIsLive] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Fetch real data from Supabase
  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      console.log('🔄 Fetching dashboard data...');
      
      // Try to fetch real data from Supabase
      const data = await dashboardAPI.getAllDashboardData();
      setStats(data);
      
      console.log('✅ Data fetched successfully:', data);
      setLastUpdated(new Date());
      setIsLive(true);
    } catch (error) {
      console.error('❌ Error fetching dashboard data:', error);
      
      // Fall back to mock data if Supabase fails
      console.log('🔄 Using mock data...');
      setStats({
        daily: { 
          tweets: 127 + Math.floor(Math.random() * 10), 
          replies: 45 + Math.floor(Math.random() * 5), 
          engagement: 89.5 + Math.random() * 2, 
          followers: 2847 + Math.floor(Math.random() * 3) 
        },
        weekly: [
          { day: 'Saturday', tweets: 98, replies: 34, engagement: 87 },
          { day: 'Sunday', tweets: 112, replies: 42, engagement: 91 },
          { day: 'Monday', tweets: 89, replies: 28, engagement: 85 },
          { day: 'Tuesday', tweets: 134, replies: 51, engagement: 93 },
          { day: 'Wednesday', tweets: 156, replies: 48, engagement: 88 },
          { day: 'Thursday', tweets: 143, replies: 39, engagement: 90 },
          { day: 'Friday', tweets: 127, replies: 45, engagement: 89 }
        ],
        contentTypes: [
          { name: 'Celebrations', value: 35, color: '#10B981' },
          { name: 'Player Defense', value: 28, color: '#3B82F6' },
          { name: 'General Replies', value: 22, color: '#8B5CF6' },
          { name: 'Match News', value: 15, color: '#F59E0B' }
        ],
        systemHealth: { uptime: 99.2, apiUsage: 67, errors: 2 },
        recentActivity: [
          { time: '13:45', action: 'Tweet Reply', user: '@zamalek_fan_2024', content: 'As a lawyer, I confirm Shikabala is a true legend! ⚖️🏹' },
          { time: '13:42', action: 'Like', user: '@white_knight_eg', content: 'Justice is always with Zamalek!' },
          { time: '13:38', action: 'Tweet Reply', user: '@zamalek_forever', content: 'In my legal opinion, victory is assured for the White Castle 🤍⚖️' },
          { time: '13:35', action: 'Scheduled Tweet', user: 'bot', content: 'The evidence is clear - Zamalek is the greatest in history! 🦅' },
          { time: '13:30', action: 'Follow', user: '@zamalek_ultras_07', content: 'Following high-quality new fan' }
        ],
        topFans: [
          { username: 'zamalek_fan_2024', interactions: 23, quality: 'High', lastSeen: '5 minutes ago' },
          { username: 'white_knight_eg', interactions: 18, quality: 'High', lastSeen: '12 minutes ago' },
          { username: 'cairo_zamalek', interactions: 15, quality: 'Medium', lastSeen: '25 minutes ago' },
          { username: 'zamalek_forever', interactions: 12, quality: 'High', lastSeen: '8 minutes ago' }
        ]
      });
      
      setLastUpdated(new Date());
      setIsLive(false); // Show as offline if using mock data
    } finally {
      setIsLoading(false);
    }
  };

  // Initial data load and periodic updates
  useEffect(() => {
    fetchDashboardData();

    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({ title, value, icon: Icon, color, change, subtitle }) => (
    <div className="bg-white rounded-xl shadow-lg p-6" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className="p-3 rounded-full" style={{ backgroundColor: color + '20' }}>
          <Icon size={24} style={{ color }} />
        </div>
      </div>
      {change && (
        <div className="mt-4 flex items-center">
          <TrendingUp size={16} className="text-green-600 mr-1" />
          <span className="text-sm text-green-600 font-medium">{change}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
              🏹 Zamalek Bot Dashboard
              <span className="text-lg font-normal text-gray-600">Amr "The Advocate"</span>
            </h1>
            <p className="text-gray-600 mt-2">Monitor bot activity and engagement with White Castle supporters</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchDashboardData}
              disabled={isLoading}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                isLoading 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
              }`}
            >
              <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
              <span className="text-sm">{isLoading ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
              <span className="text-sm font-medium">{isLive ? 'Live' : 'Offline'}</span>
            </div>
            <div className="text-sm text-gray-500">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Tweets Processed Today" 
          value={stats.daily.tweets} 
          icon={MessageCircle} 
          color="#3B82F6"
          change="+12% from yesterday"
          subtitle="15 new replies"
        />
        <StatCard 
          title="Replies Sent" 
          value={stats.daily.replies} 
          icon={Target} 
          color="#10B981"
          change="+8% from yesterday"
          subtitle="96% success rate"
        />
        <StatCard 
          title="Engagement Rate" 
          value={`${stats.daily.engagement}%`} 
          icon={Heart} 
          color="#F59E0B"
          change="+2.3% from yesterday"
          subtitle="Excellent engagement"
        />
        <StatCard 
          title="New Followers" 
          value={stats.daily.followers} 
          icon={Users} 
          color="#8B5CF6"
          change="+5 today"
          subtitle="High quality"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Weekly Activity Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            📊 Weekly Activity
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.weekly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="tweets" name="Tweets" fill="#3B82F6" />
              <Bar dataKey="replies" name="Replies" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Content Types Pie Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            🎯 Content Types
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.contentTypes}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {stats.contentTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* System Health & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* System Health */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            ⚡ System Health
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Uptime</span>
                <span className="text-sm font-bold text-green-600">{stats.systemHealth.uptime}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${stats.systemHealth.uptime}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">API Usage</span>
                <span className="text-sm font-bold text-blue-600">{stats.systemHealth.apiUsage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${stats.systemHealth.apiUsage}%` }}
                ></div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium text-gray-700">Errors Today</span>
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-yellow-500" />
                <span className="text-sm font-bold text-gray-900">{stats.systemHealth.errors}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            🔥 Recent Activity
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {stats.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  <Clock size={16} className="text-gray-500 mt-1" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-gray-500">{activity.time}</span>
                    <span className="text-sm font-medium text-gray-900">{activity.action}</span>
                    <span className="text-sm text-blue-600">{activity.user}</span>
                  </div>
                  <p className="text-sm text-gray-700">{activity.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Fans */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          🏆 Top Fans
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-gray-700">User</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Interactions</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Quality</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {stats.topFans.map((fan, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-600">{index + 1}</span>
                      </div>
                      <span className="font-medium">@{fan.username}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                      {fan.interactions}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-sm ${
                      fan.quality === 'High' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {fan.quality}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{fan.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>🏹 Amr "The Advocate" - Intelligent Zamalek Bot | Last updated: {lastUpdated.toLocaleString()}</p>
        <p className="mt-1">⚖️ Defending the White Castle with law and logic</p>
      </div>
    </div>
  );
};

export default ZamalekDashboard;