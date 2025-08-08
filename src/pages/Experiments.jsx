import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Play, 
  Pause, 
  Square,
  FlaskConical, 
  Clock, 
  CheckCircle, 
  XCircle,
  BarChart3
} from 'lucide-react'
import DataTable from '../components/ui/DataTable'

export default function Experiments() {
  const [activeTab, setActiveTab] = useState('running')

  const experiments = [
    {
      id: 'exp_1',
      name: 'Li-ion Cathode Thermal Stability',
      material: 'Li₁.₂Ni₀.₁₃Mn₀.₅₄Co₀.₁₃O₂',
      status: 'running',
      progress: 67,
      startTime: '2024-01-15T10:30:00Z',
      estimatedCompletion: '2024-01-16T14:30:00Z',
      targetProperty: 'Thermal conductivity',
      confidence: 0.89
    },
    {
      id: 'exp_2',
      name: 'Perovskite Bandgap Measurement',
      material: 'CH₃NH₃PbI₃',
      status: 'completed',
      progress: 100,
      startTime: '2024-01-14T09:00:00Z',
      completionTime: '2024-01-14T18:45:00Z',
      targetProperty: 'Bandgap energy',
      confidence: 0.94
    },
    {
      id: 'exp_3',
      name: 'Alloy Tensile Strength Test',
      material: 'Ti₆Al₄V',
      status: 'failed',
      progress: 45,
      startTime: '2024-01-13T14:15:00Z',
      failureTime: '2024-01-13T20:30:00Z',
      targetProperty: 'Tensile strength',
      confidence: 0.72
    },
    {
      id: 'exp_4',
      name: 'Graphene Conductivity Analysis',
      material: 'Monolayer Graphene',
      status: 'pending',
      progress: 0,
      scheduledTime: '2024-01-16T08:00:00Z',
      targetProperty: 'Electrical conductivity',
      confidence: 0.91
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return <Play className="h-4 w-4 text-blue-400" />
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-400" />
      case 'failed': return <XCircle className="h-4 w-4 text-red-400" />
      case 'pending': return <Clock className="h-4 w-4 text-yellow-400" />
      default: return <FlaskConical className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-blue-400 bg-blue-400/20'
      case 'completed': return 'text-green-400 bg-green-400/20'
      case 'failed': return 'text-red-400 bg-red-400/20'
      case 'pending': return 'text-yellow-400 bg-yellow-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  const filteredExperiments = experiments.filter(exp => {
    if (activeTab === 'all') return true
    return exp.status === activeTab
  })

  const columns = [
    {
      key: 'name',
      label: 'Experiment',
      render: (value, row) => (
        <div>
          <h3 className="font-semibold text-white">{value}</h3>
          <p className="text-sm text-gray-400">{row.material}</p>
          <p className="text-xs text-gray-500 mt-1">{row.targetProperty}</p>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value, row) => (
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            {getStatusIcon(value)}
            <span className={`px-2 py-1 rounded-md text-xs capitalize ${getStatusColor(value)}`}>
              {value}
            </span>
          </div>
          {row.status === 'running' && (
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${row.progress}%` }}
              />
            </div>
          )}
        </div>
      )
    },
    {
      key: 'confidence',
      label: 'Confidence',
      render: (value) => (
        <span className="text-white font-medium">
          {(value * 100).toFixed(0)}%
        </span>
      )
    },
    {
      key: 'timing',
      label: 'Timing',
      render: (value, row) => {
        const formatDate = (dateString) => 
          new Date(dateString).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })
        
        return (
          <div className="text-sm">
            <p className="text-gray-400">
              Started: {formatDate(row.startTime)}
            </p>
            {row.completionTime && (
              <p className="text-green-400">
                Completed: {formatDate(row.completionTime)}
              </p>
            )}
            {row.estimatedCompletion && row.status === 'running' && (
              <p className="text-blue-400">
                Est. completion: {formatDate(row.estimatedCompletion)}
              </p>
            )}
            {row.scheduledTime && row.status === 'pending' && (
              <p className="text-yellow-400">
                Scheduled: {formatDate(row.scheduledTime)}
              </p>
            )}
          </div>
        )
      }
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          {row.status === 'running' && (
            <>
              <button className="p-2 text-yellow-400 hover:text-yellow-300 hover:bg-yellow-400/10 rounded-md">
                <Pause className="h-4 w-4" />
              </button>
              <button className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-md">
                <Square className="h-4 w-4" />
              </button>
            </>
          )}
          {row.status === 'completed' && (
            <button className="p-2 text-accent hover:text-accent/80 hover:bg-accent/10 rounded-md">
              <BarChart3 className="h-4 w-4" />
            </button>
          )}
          {row.status === 'pending' && (
            <button className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-400/10 rounded-md">
              <Play className="h-4 w-4" />
            </button>
          )}
        </div>
      )
    }
  ]

  const tabs = [
    { id: 'all', label: 'All Experiments', count: experiments.length },
    { id: 'running', label: 'Running', count: experiments.filter(e => e.status === 'running').length },
    { id: 'completed', label: 'Completed', count: experiments.filter(e => e.status === 'completed').length },
    { id: 'pending', label: 'Pending', count: experiments.filter(e => e.status === 'pending').length },
    { id: 'failed', label: 'Failed', count: experiments.filter(e => e.status === 'failed').length }
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display gradient-text">Experiments</h1>
          <p className="text-gray-400 mt-2">
            Track and manage material property experiments
          </p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="h-5 w-5" />
          <span>New Experiment</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Experiments', value: '8', icon: Play, color: 'text-blue-400' },
          { label: 'Completed Today', value: '3', icon: CheckCircle, color: 'text-green-400' },
          { label: 'Avg. Confidence', value: '87%', icon: BarChart3, color: 'text-accent' },
          { label: 'Success Rate', value: '94%', icon: FlaskConical, color: 'text-primary' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface rounded-lg p-6 border border-white/10 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">{stat.label}</p>
                <p className="text-2xl font-semibold text-white mt-2">{stat.value}</p>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Experiment Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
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
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab.id
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-700 text-gray-400'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Experiments Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-surface rounded-lg border border-white/10 shadow-card overflow-hidden"
      >
        <DataTable
          data={filteredExperiments}
          columns={columns}
          variant="expanded"
        />
      </motion.div>
    </div>
  )
}