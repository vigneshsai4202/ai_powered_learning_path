import { motion } from 'framer-motion'
import { CheckCircle, Circle, Lock } from 'lucide-react'

const MindmapView = ({ mindmap }) => {
  if (!mindmap) return null

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-6">Learning Path: {mindmap.title}</h3>
      <div className="space-y-4">
        {mindmap.nodes.map((node, index) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center space-x-4"
            style={{ marginLeft: `${(node.level - 1) * 30}px` }}
          >
            <div className="flex-shrink-0">
              {node.progress === 100 ? (
                <CheckCircle className="text-success" size={24} />
              ) : node.progress > 0 ? (
                <Circle className="text-primary" size={24} />
              ) : (
                <Lock className="text-gray-500" size={24} />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-medium">{node.label}</span>
                <span className="text-sm text-gray-400">{node.progress}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-primary to-cyan h-2 rounded-full transition-all"
                  style={{ width: `${node.progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default MindmapView