import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  FileSpreadsheet, 
  BarChart3, 
  Brain, 
  TrendingUp,
  Users,
  Database,
  Clock,
  Activity
} from 'lucide-react';
import { RootState } from '../../store';

const Dashboard: React.FC = () => {
  const { files, insights } = useSelector((state: RootState) => state.data);
  const { charts } = useSelector((state: RootState) => state.charts);
  const { user } = useSelector((state: RootState) => state.auth);

  const stats = [
    {
      name: 'Total Files',
      value: files.length,
      change: '+12%',
      changeType: 'increase',
      icon: FileSpreadsheet,
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Charts Created',
      value: charts.length,
      change: '+5%',
      changeType: 'increase',
      icon: BarChart3,
      color: 'from-purple-500 to-purple-600',
    },
    {
      name: 'AI Insights',
      value: insights.length,
      change: '+8%',
      changeType: 'increase',
      icon: Brain,
      color: 'from-green-500 to-green-600',
    },
    {
      name: 'Total Data Points',
      value: files.reduce((sum, file) => {
        return sum + Object.values(file.data).reduce((sheetSum, sheet) => sheetSum + sheet.length, 0);
      }, 0),
      change: '+15%',
      changeType: 'increase',
      icon: Database,
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const recentFiles = files.slice(0, 5);
  const recentCharts = charts.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, {user?.name}! Here's what's happening with your data.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm text-gray-500">Last updated</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date().toLocaleDateString()}
            </p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <div className="flex items-center mt-1">
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">vs last month</span>
                </div>
              </div>
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Files */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Files</h3>
            <FileSpreadsheet className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-3">
            {recentFiles.length > 0 ? (
              recentFiles.map((file) => (
                <div key={file.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50/50 rounded-lg transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <FileSpreadsheet className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 truncate">{file.originalName}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{(file.size / 1024).toFixed(1)} KB</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <FileSpreadsheet className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500">No files uploaded yet</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Charts */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Charts</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-3">
            {recentCharts.length > 0 ? (
              recentCharts.map((chart) => (
                <div key={chart.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50/50 rounded-lg transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 truncate">{chart.name}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span className="capitalize">{chart.type}</span>
                      <span>•</span>
                      <span>{new Date(chart.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500">No charts created yet</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* AI Insights */}
      {insights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Latest AI Insights</h3>
            <Brain className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {insights.slice(0, 3).map((insight) => (
              <div key={insight.id} className="border border-gray-200 rounded-lg p-4">
                <p className="text-gray-700 mb-2">{insight.summary}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    Confidence: {Math.round(insight.confidence * 100)}%
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(insight.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">Ready to analyze your data?</h3>
            <p className="text-blue-100">Upload a new Excel file and start creating insights</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
              Upload File
            </button>
            <button className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              Create Chart
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;