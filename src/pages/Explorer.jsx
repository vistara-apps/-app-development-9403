import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Wand2, Download, Info, Loader2 } from 'lucide-react'
import MaterialCard from '../components/ui/MaterialCard'
import { generateMaterialCandidates, explainMaterial } from '../services/openai'
import toast from 'react-hot-toast'

export default function Explorer() {
  const [targetProperties, setTargetProperties] = useState([])
  const [propertyInput, setPropertyInput] = useState('')
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedMaterial, setSelectedMaterial] = useState(null)
  const [explanation, setExplanation] = useState('')
  const [explainLoading, setExplainLoading] = useState(false)

  const commonProperties = [
    'High energy density',
    'Thermal conductivity',
    'Electrical conductivity',
    'Mechanical strength',
    'Corrosion resistance',
    'Low bandgap',
    'High melting point',
    'Magnetic properties'
  ]

  const addProperty = (property) => {
    if (!targetProperties.includes(property)) {
      setTargetProperties([...targetProperties, property])
    }
  }

  const removeProperty = (property) => {
    setTargetProperties(targetProperties.filter(p => p !== property))
  }

  const handleGenerate = async () => {
    if (targetProperties.length === 0) {
      toast.error('Please add at least one target property')
      return
    }

    setLoading(true)
    try {
      const candidates = await generateMaterialCandidates(targetProperties, 8)
      setMaterials(candidates)
      toast.success(`Generated ${candidates.length} material candidates`)
    } catch (error) {
      toast.error('Failed to generate materials')
    } finally {
      setLoading(false)
    }
  }

  const handleMaterialClick = async (material) => {
    setSelectedMaterial(material)
    setExplainLoading(true)
    try {
      const explanation = await explainMaterial(material)
      setExplanation(explanation)
    } catch (error) {
      setExplanation('Unable to generate explanation at this time.')
    } finally {
      setExplainLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-display gradient-text">AI Explorer</h1>
        <p className="text-gray-400 mt-2">
          Generate and explore material candidates using AI
        </p>
      </div>

      {/* Target Properties Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface rounded-lg p-6 border border-white/10 shadow-card"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Target Properties</h2>
        
        <div className="space-y-4">
          {/* Custom Property Input */}
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Enter target property..."
              value={propertyInput}
              onChange={(e) => setPropertyInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && propertyInput.trim()) {
                  addProperty(propertyInput.trim())
                  setPropertyInput('')
                }
              }}
              className="flex-1 px-3 py-2 bg-bg border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={() => {
                if (propertyInput.trim()) {
                  addProperty(propertyInput.trim())
                  setPropertyInput('')
                }
              }}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Add
            </button>
          </div>

          {/* Common Properties */}
          <div>
            <p className="text-sm text-gray-400 mb-2">Common properties:</p>
            <div className="flex flex-wrap gap-2">
              {commonProperties.map((property) => (
                <button
                  key={property}
                  onClick={() => addProperty(property)}
                  disabled={targetProperties.includes(property)}
                  className="px-3 py-1 text-sm rounded-md border border-accent/50 text-accent hover:bg-accent/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {property}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Properties */}
          {targetProperties.length > 0 && (
            <div>
              <p className="text-sm text-gray-400 mb-2">Selected properties:</p>
              <div className="flex flex-wrap gap-2">
                {targetProperties.map((property) => (
                  <span
                    key={property}
                    className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-md flex items-center"
                  >
                    {property}
                    <button
                      onClick={() => removeProperty(property)}
                      className="ml-2 text-primary/70 hover:text-primary"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading || targetProperties.length === 0}
            className="flex items-center justify-center space-x-2 w-full py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Wand2 className="h-5 w-5" />
            )}
            <span>{loading ? 'Generating...' : 'Generate Materials'}</span>
          </button>
        </div>
      </motion.div>

      {/* Results */}
      {materials.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">
              Generated Candidates ({materials.length})
            </h2>
            <button className="flex items-center space-x-2 px-4 py-2 bg-surface border border-white/10 rounded-lg text-white hover:bg-white/5 transition-colors">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <MaterialCard
                key={material.id}
                material={material}
                variant="detailed"
                onClick={() => handleMaterialClick(material)}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Material Details Modal */}
      <AnimatePresence>
        {selectedMaterial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedMaterial(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-surface rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    {selectedMaterial.composition}
                  </h2>
                  <p className="text-gray-400">{selectedMaterial.structure}</p>
                </div>
                <button
                  onClick={() => setSelectedMaterial(null)}
                  className="text-gray-400 hover:text-white"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                {/* Properties */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Predicted Properties</h3>
                  <div className="space-y-2">
                    {selectedMaterial.predictions.map((pred, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                        <span className="text-gray-300">{pred.property}</span>
                        <div className="text-right">
                          <span className="text-white font-medium">
                            {pred.value.toFixed(2)}
                          </span>
                          <span className="text-gray-500 text-sm ml-1">
                            ±{pred.uncertainty.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Explanation */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <Info className="h-5 w-5 mr-2" />
                    AI Explanation
                  </h3>
                  <div className="bg-white/5 rounded-lg p-4">
                    {explainLoading ? (
                      <div className="flex items-center space-x-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="text-gray-400">Generating explanation...</span>
                      </div>
                    ) : (
                      <p className="text-gray-300 leading-relaxed">{explanation}</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}