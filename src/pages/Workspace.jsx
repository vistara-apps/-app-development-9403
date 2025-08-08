import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Plus, 
  Settings, 
  Share2, 
  FileText, 
  Shield, 
  Clock,
  GitBranch
} from 'lucide-react'
import { useWorkspace } from '../contexts/WorkspaceContext'

export default function Workspace() {
  const { currentWorkspace } = useWorkspace()
  const [activeTab, setActiveTab] = useState('overview')

  const collaborators = [
    {
      id: '1',
      name: 'Dr. Sarah Chen',
      email: 'sarah.chen@example.com',
      role: 'owner',
      avatar: 'SC',
      lastActive: '2 minutes ago'
    },
    {
      id: '2',
      name: 'Prof. Michael Rodriguez',
      email: 'mrodriguez@university.edu',
      role: 'admin',
      avatar: 'MR',
      lastActive: '1 hour ago'
    },
    {
      id: '3',
      name: 'Dr. Lisa Wang',
      email: 'lisa.wang@research.org',
      role: 'collaborator',
      avatar: 'LW',
      lastActive: '3 hours ago'
    }
  ]

  const recentActivity = [
    {
      id: '1',
      user: 'Dr. Sarah Chen',
      action: 'generated 12 new material candidates',
      timestamp: '10 minutes ago',
      type: 'generation'
    },
    {
      id: '2',
      user: 'Prof. Michael Rodriguez',
      action: 'completed thermal conductivity experiment',
      timestamp: '2 hours ago',
      type: 'experiment'
    },
    {
      id: '3',
      user: 'Dr. Lisa Wang',
      action: 'added new dataset: "Advanced Ceramics DB"',
      timestamp: '5 hours ago',
      type: 'dataset'
    }
  ]

  const ipAssets = [
    {
      id: '1',
      name: 'High-Conductivity Polymer Composite',
      type: 'Material Design',
      hash: '0x7d865e...a3f8c2',
      license: 'Proprietary',
      created: '2024-01-15',
      owner: 'Dr. Sarah Chen'
    },
    {
      id: '2',
      name: 'Novel Battery Electrolyte Formula',
      type: 'Chemical Composition',
      hash: '0x9b341f...d7e5a1',
      license: 'CC BY-SA 4.0',
      created: '2024-01-12',
      owner: 'Prof. Michael Rodriguez'
    }
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'collaborators', label: 'Collaborators', icon: Users },
    { id: 'ip-provenance', label: 'IP & Provenance', icon: Shield },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display gradient-text">{currentWorkspace?.name}</h1>
          <p className="text-gray-400 mt-2">
            Collaborative workspace for materials research
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
            <Share2 className="h-5 w-5" />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            <Plus className="h-5 w-5" />
            <span>Invite</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface rounded-lg border border-white/10 shadow-card"
      >
        <div className="flex space-x-1 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Workspace Stats */}
            <div className="bg-surface rounded-lg p-6 border border-white/10 shadow-card">
              <h2 className="text-xl font-semibold text-white mb-6">Workspace Statistics</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Materials Generated', value: '1,247' },
                  { label: 'Active Experiments', value: '23' },
                  { label: 'Datasets', value: '12' },
                  { label: 'Collaborators', value: '8' }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white/5 rounded-lg">
                    <p className="text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-surface rounded-lg p-6 border border-white/10 shadow-card">
              <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <GitBranch className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white">
                        <span className="font-medium">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-xs text-gray-400">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'collaborators' && (
          <div className="space-y-6">
            {/* Collaborator List */}
            <div className="bg-surface rounded-lg p-6 border border-white/10 shadow-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Team Members</h2>
                <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  <Plus className="h-4 w-4" />
                  <span>Add Member</span>
                </button>
              </div>
              
              <div className="space-y-4">
                {collaborators.map((collaborator) => (
                  <div key={collaborator.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-semibold">
                        {collaborator.avatar}
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{collaborator.name}</h3>
                        <p className="text-sm text-gray-400">{collaborator.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-md text-xs capitalize ${
                          collaborator.role === 'owner' ? 'bg-green-500/20 text-green-400' :
                          collaborator.role === 'admin' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {collaborator.role}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {collaborator.lastActive}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ip-provenance' && (
          <div className="space-y-6">
            {/* IP Assets */}
            <div className="bg-surface rounded-lg p-6 border border-white/10 shadow-card">
              <h2 className="text-xl font-semibold text-white mb-6">IP Assets & Provenance</h2>
              
              <div className="space-y-4">
                {ipAssets.map((asset) => (
                  <div key={asset.id} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-white">{asset.name}</h3>
                        <p className="text-sm text-gray-400 mt-1">{asset.type}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                          <span>Hash: {asset.hash}</span>
                          <span>Created: {asset.created}</span>
                          <span>Owner: {asset.owner}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-md text-xs ${
                          asset.license === 'Proprietary' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                        }`}>
                          {asset.license}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* General Settings */}
            <div className="bg-surface rounded-lg p-6 border border-white/10 shadow-card">
              <h2 className="text-xl font-semibold text-white mb-6">Workspace Settings</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Workspace Name
                  </label>
                  <input
                    type="text"
                    defaultValue={currentWorkspace?.name}
                    className="w-full px-3 py-2 bg-bg border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Visibility
                  </label>
                  <select className="w-full px-3 py-2 bg-bg border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div>
                    <h3 className="font-medium text-white">Enable IP Tracking</h3>
                    <p className="text-sm text-gray-400">Automatically track intellectual property for generated materials</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}