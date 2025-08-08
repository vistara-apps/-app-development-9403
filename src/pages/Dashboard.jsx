import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  TrendingUp,
  Database,
  FlaskConical,
  Search,
  ArrowRight,
  Beaker,
  Target,
  Cpu
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const stats = [
    {
      name: 'Materials Generated',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Beaker
    },
    {
      name: 'Active Experiments',
      value: '23',
      change: '+4',
      trend: 'up',
      icon: FlaskConical
    },
    {
      name: 'Target Properties',
      value: '8',
      change: '+2',
      trend: 'up',
      icon: Target
    },
    {
      name: 'AI Predictions',
      value: '5,892',
      change: '+18%',
      trend: 'up',
      icon: Cpu
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'generation',
      description: 'Generated 15 battery electrode candidates',
      timestamp: '2 hours ago',
      confidence: 0.87
    },
    {
      id: 2,
      type: 'experiment',
      description: 'Completed thermal conductivity experiment',
      timestamp: '4 hours ago',
      confidence: 0.92
    },
    {
      id: 3,
      type: 'dataset',
      description: 'Added new perovskite structures dataset',
      timestamp: '1 day ago',
      confidence: 0.95
    }
  ]

  const performanceData = [
    { name: 'Jan', predictions: 65, experiments: 45 },
    { name: 'Feb', predictions: 78, experiments: 52 },
    { name: 'Mar', predictions: 90, experiments: 61 },
    { name: 'Apr', predictions: 85, experiments: 58 },
    { name: 'May', predictions: 95, experiments: 67 },
    { name: 'Jun', predictions: 105, experiments: 73 }
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-display gradient-text">Dashboard</h1>
        <p className="text-gray-400 mt-2">
          Overview of your materials discovery progress
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface rounded-lg p-6 border border-white/10 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">{stat.name}</p>
                <p className="text-2xl font-semibold text-white mt-2">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
                  <span className="text-sm text-green-400">{stat.change}</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-surface rounded-lg p-6 border border-white/10 shadow-card"
      >
        <h2 className="text-xl font-semibold text-white mb-6">Performance Trends</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" />
              <YAxis stroke="rgba(255,255,255,0.6)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(256, 25%, 14%)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Line
                type="monotone"
                dataKey="predictions"
                stroke="hsl(240, 90%, 50%)"
                strokeWidth={2}
                name="AI Predictions"
              />
              <Line
                type="monotone"
                dataKey="experiments"
                stroke="hsl(180, 70%, 40%)"
                strokeWidth={2}
                name="Experiments"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-surface rounded-lg p-6 border border-white/10 shadow-card"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                <div>
                  <p className="text-white text-sm">{activity.description}</p>
                  <p className="text-gray-400 text-xs">{activity.timestamp}</p>
                </div>
                <div className="text-right">
                  <span className="text-green-400 text-sm font-medium">
                    {(activity.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-surface rounded-lg p-6 border border-white/10 shadow-card"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
          <div className="space-y-4">
            <Link
              to="/explorer"
              className="flex items-center justify-between p-4 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors group"
            >
              <div className="flex items-center">
                <Search className="h-6 w-6 text-primary mr-3" />
                <div>
                  <p className="text-white font-medium">Start AI Exploration</p>
                  <p className="text-gray-400 text-sm">Generate new material candidates</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/datasets"
              className="flex items-center justify-between p-4 rounded-lg bg-accent/10 border border-accent/20 hover:bg-accent/20 transition-colors group"
            >
              <div className="flex items-center">
                <Database className="h-6 w-6 text-accent mr-3" />
                <div>
                  <p className="text-white font-medium">Browse Datasets</p>
                  <p className="text-gray-400 text-sm">Access curated materials data</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-accent group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/experiments"
              className="flex items-center justify-between p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 hover:bg-yellow-500/20 transition-colors group"
            >
              <div className="flex items-center">
                <FlaskConical className="h-6 w-6 text-yellow-500 mr-3" />
                <div>
                  <p className="text-white font-medium">Run Experiment</p>
                  <p className="text-gray-400 text-sm">Test material properties</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-yellow-500 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}