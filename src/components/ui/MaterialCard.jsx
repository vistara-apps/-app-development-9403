import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

export default function MaterialCard({ material, variant = 'compact', onClick }) {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-green-400'
    if (confidence >= 0.6) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getConfidenceIcon = (confidence) => {
    if (confidence >= 0.8) return TrendingUp
    if (confidence >= 0.6) return AlertCircle
    return TrendingDown
  }

  const ConfidenceIcon = getConfidenceIcon(material.confidence)

  return (
    <motion.div
      className={`bg-surface rounded-lg border border-white/10 p-4 hover:border-white/20 transition-all cursor-pointer shadow-card ${
        variant === 'detailed' ? 'p-6' : ''
      }`}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      layout
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white mb-1">{material.composition}</h3>
          <p className="text-sm text-gray-400">{material.structure}</p>
        </div>
        <div className="flex items-center space-x-1">
          <ConfidenceIcon className={`h-4 w-4 ${getConfidenceColor(material.confidence)}`} />
          <span className={`text-sm font-medium ${getConfidenceColor(material.confidence)}`}>
            {(material.confidence * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      {variant === 'detailed' && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-300 mb-2">Target Properties</h4>
          <div className="flex flex-wrap gap-2">
            {material.targetProperties.map((prop, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-md"
              >
                {prop}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-300">Predictions</h4>
        {material.predictions.slice(0, variant === 'detailed' ? 4 : 2).map((pred, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-sm text-gray-400">{pred.property}</span>
            <div className="text-right">
              <span className="text-sm font-medium text-white">
                {pred.value.toFixed(2)}
              </span>
              <span className="text-xs text-gray-500 ml-1">
                ±{pred.uncertainty.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
        {material.predictions.length > (variant === 'detailed' ? 4 : 2) && (
          <p className="text-xs text-gray-500">
            +{material.predictions.length - (variant === 'detailed' ? 4 : 2)} more properties
          </p>
        )}
      </div>
    </motion.div>
  )
}