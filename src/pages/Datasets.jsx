import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Search, Filter, Database, ExternalLink, Lock, Unlock } from 'lucide-react'
import DataTable from '../components/ui/DataTable'

export default function Datasets() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const datasets = [
    {
      id: 'ds_1',
      name: 'Perovskite Solar Cell Database',
      description: 'Comprehensive database of perovskite materials for photovoltaic applications',
      license: 'CC BY 4.0',
      source: 'Materials Project',
      version: '2.1.0',
      size: '45.2 MB',
      entries: 12847,
      lastUpdated: '2024-01-15',
      type: 'Experimental',
      access: 'public'
    },
    {
      id: 'ds_2',
      name: 'Battery Electrode Materials',
      description: 'High-throughput computational data for lithium-ion battery electrodes',
      license: 'Commercial License',
      source: 'EnergyLab Consortium',
      version: '1.5.3',
      size: '128.7 MB',
      entries: 8934,
      lastUpdated: '2024-01-10',
      type: 'Computational',
      access: 'premium'
    },
    {
      id: 'ds_3',
      name: 'Thermoelectric Properties DB',
      description: 'Experimental and calculated thermoelectric properties of inorganic materials',
      license: 'Open Data Commons',
      source: 'TELab Research',
      version: '3.0.1',
      size: '89.3 MB',
      entries: 15632,
      lastUpdated: '2024-01-08',
      type: 'Hybrid',
      access: 'public'
    },
    {
      id: 'ds_4',
      name: 'Mechanical Properties of Alloys',
      description: 'Tensile strength, hardness, and elastic modulus data for metallic alloys',
      license: 'Proprietary',
      source: 'MetalWorks Inc.',
      version: '2.3.0',
      size: '67.1 MB',
      entries: 5678,
      lastUpdated: '2024-01-05',
      type: 'Experimental',
      access: 'premium'
    }
  ]

  const filteredDatasets = datasets.filter(dataset => {
    const matchesSearch = dataset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dataset.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || dataset.access === selectedFilter
    return matchesSearch && matchesFilter
  })

  const columns = [
    {
      key: 'name',
      label: 'Dataset',
      render: (value, row) => (
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-white">{value}</h3>
            {row.access === 'premium' ? (
              <Lock className="h-4 w-4 text-yellow-500" />
            ) : (
              <Unlock className="h-4 w-4 text-green-500" />
            )}
          </div>
          <p className="text-sm text-gray-400 mt-1">{row.description}</p>
          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
            <span>{row.entries.toLocaleString()} entries</span>
            <span>{row.size}</span>
            <span>v{row.version}</span>
          </div>
        </div>
      )
    },
    {
      key: 'source',
      label: 'Source',
      render: (value, row) => (
        <div>
          <p className="text-white">{value}</p>
          <p className="text-sm text-gray-400">{row.type}</p>
        </div>
      )
    },
    {
      key: 'license',
      label: 'License',
      render: (value, row) => (
        <div>
          <span className={`px-2 py-1 rounded-md text-xs ${
            row.access === 'public' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {value}
          </span>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md">
            <Download className="h-4 w-4" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md">
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-display gradient-text">Datasets</h1>
        <p className="text-gray-400 mt-2">
          Access curated materials datasets with clear licensing terms
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Datasets', value: '847', icon: Database },
          { label: 'Open Access', value: '234', icon: Unlock },
          { label: 'Premium Access', value: '156', icon: Lock },
          { label: 'Total Entries', value: '2.3M', icon: Database }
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
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-surface rounded-lg p-6 border border-white/10 shadow-card"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search datasets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-2 bg-bg border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Access</option>
              <option value="public">Public</option>
              <option value="premium">Premium</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Datasets Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-surface rounded-lg border border-white/10 shadow-card overflow-hidden"
      >
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-semibold text-white">
            Available Datasets ({filteredDatasets.length})
          </h2>
        </div>
        <DataTable
          data={filteredDatasets}
          columns={columns}
          variant="expanded"
        />
      </motion.div>
    </div>
  )
}