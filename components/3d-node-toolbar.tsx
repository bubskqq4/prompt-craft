'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion, useSpring, AnimatePresence } from 'framer-motion'
import { User, Lightbulb, List, FileText, MessageSquare, Target } from 'lucide-react'

interface NodeItem {
  label: string
  id: string
  icon: React.ReactNode
  color: string
}

interface NodeToolbarProps {
  onAddNode: (type: string) => void
}

/**
 * 3D Adaptive Node Toolbar
 * Beautiful 3D pill that expands to show all node types
 */
export const NodeToolbar: React.FC<NodeToolbarProps> = ({ onAddNode }) => {
  const [activeNode, setActiveNode] = useState('persona')
  const [expanded, setExpanded] = useState(false)
  const [hovering, setHovering] = useState(false)
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  
  const nodeItems: NodeItem[] = [
    { label: 'Persona', id: 'persona', icon: <User className="h-4 w-4" />, color: '#3b82f6' },
    { label: 'Main Idea', id: 'idea', icon: <Lightbulb className="h-4 w-4" />, color: '#a855f7' },
    { label: 'Features', id: 'features', icon: <List className="h-4 w-4" />, color: '#10b981' },
    { label: 'Context', id: 'context', icon: <FileText className="h-4 w-4" />, color: '#f97316' },
    { label: 'Tone', id: 'tone', icon: <MessageSquare className="h-4 w-4" />, color: '#ec4899' },
    { label: 'Output', id: 'output', icon: <Target className="h-4 w-4" />, color: '#6b7280' },
  ]

  // Spring animations for smooth motion
  const pillWidth = useSpring(140, { stiffness: 220, damping: 25, mass: 1 })

  // Handle hover expansion
  useEffect(() => {
    if (hovering) {
      setExpanded(true)
      pillWidth.set(680)
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setExpanded(false)
        pillWidth.set(140)
      }, 600)
    }

    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    }
  }, [hovering, pillWidth])

  const handleMouseEnter = () => {
    setHovering(true)
  }

  const handleMouseLeave = () => {
    setHovering(false)
  }

  const handleNodeClick = (nodeId: string) => {
    setActiveNode(nodeId)
    onAddNode(nodeId)
    setHovering(false)
  }

  const activeItem = nodeItems.find(item => item.id === activeNode)

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-full"
      style={{
        width: pillWidth,
        height: '56px',
        background: `
          linear-gradient(135deg, 
            #fcfcfd 0%, 
            #f8f8fa 15%, 
            #f3f4f6 30%, 
            #eeeff2 45%, 
            #e9eaed 60%, 
            #e4e5e8 75%, 
            #dee0e3 90%, 
            #e2e3e6 100%
          )
        `,
        boxShadow: expanded
          ? `
            0 2px 4px rgba(0, 0, 0, 0.08),
            0 6px 12px rgba(0, 0, 0, 0.12),
            0 12px 24px rgba(0, 0, 0, 0.14),
            0 24px 48px rgba(0, 0, 0, 0.10),
            inset 0 2px 2px rgba(255, 255, 255, 0.8),
            inset 0 -3px 8px rgba(0, 0, 0, 0.12),
            inset 3px 3px 8px rgba(0, 0, 0, 0.10),
            inset -3px 3px 8px rgba(0, 0, 0, 0.09),
            inset 0 -1px 2px rgba(0, 0, 0, 0.08)
          `
          : `
            0 3px 6px rgba(0, 0, 0, 0.12),
            0 8px 16px rgba(0, 0, 0, 0.10),
            0 16px 32px rgba(0, 0, 0, 0.08),
            0 1px 2px rgba(0, 0, 0, 0.12),
            inset 0 2px 1px rgba(255, 255, 255, 0.7),
            inset 0 -2px 6px rgba(0, 0, 0, 0.10),
            inset 2px 2px 8px rgba(0, 0, 0, 0.08),
            inset -2px 2px 8px rgba(0, 0, 0, 0.07),
            inset 0 0 1px rgba(0, 0, 0, 0.15)
          `,
        overflow: 'hidden',
        transition: 'box-shadow 0.3s ease-out',
      }}
    >
      {/* 3D Effects */}
      <div 
        className="absolute inset-x-0 top-0 rounded-t-full pointer-events-none"
        style={{
          height: '2px',
          background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 5%, rgba(255, 255, 255, 1) 15%, rgba(255, 255, 255, 1) 85%, rgba(255, 255, 255, 0.95) 95%, rgba(255, 255, 255, 0) 100%)',
          filter: 'blur(0.3px)',
        }}
      />
      
      <div 
        className="absolute inset-x-0 top-0 rounded-full pointer-events-none"
        style={{
          height: '55%',
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.25) 30%, rgba(255, 255, 255, 0.10) 60%, rgba(255, 255, 255, 0) 100%)',
        }}
      />
      
      <div 
        className="absolute rounded-full pointer-events-none"
        style={{
          left: expanded ? '18%' : '15%',
          top: '16%',
          width: expanded ? '140px' : '60px',
          height: '14px',
          background: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.70) 0%, rgba(255, 255, 255, 0.35) 40%, rgba(255, 255, 255, 0.10) 70%, rgba(255, 255, 255, 0) 100%)',
          filter: 'blur(4px)',
          transform: 'rotate(-12deg)',
          transition: 'all 0.3s ease',
        }}
      />

      {/* Content */}
      <div 
        className="relative z-10 h-full flex items-center justify-center px-6"
        style={{
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro", Poppins, sans-serif',
        }}
      >
        {/* Collapsed state */}
        {!expanded && (
          <div className="flex items-center gap-2">
            <AnimatePresence mode="wait">
              {activeItem && (
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <span style={{ color: activeItem.color }}>{activeItem.icon}</span>
                  <span
                    style={{
                      fontSize: '15px',
                      fontWeight: 600,
                      color: '#1a1a1a',
                      letterSpacing: '0.3px',
                      textShadow: '0 1px 0 rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    {activeItem.label}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Expanded state */}
        {expanded && (
          <div className="flex items-center justify-evenly w-full gap-1">
            {nodeItems.map((item, index) => {
              const isActive = item.id === activeNode
              
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: index * 0.05,
                    duration: 0.2,
                  }}
                  onClick={() => handleNodeClick(item.id)}
                  className="flex flex-col items-center gap-1 cursor-pointer transition-all duration-200"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '6px 8px',
                    outline: 'none',
                    transform: isActive ? 'translateY(-2px)' : 'translateY(0)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.transform = 'translateY(0)'
                    }
                  }}
                >
                  <span style={{ color: isActive ? item.color : '#6b7280' }}>
                    {item.icon}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? '#1a1a1a' : '#6b7280',
                      letterSpacing: '0.2px',
                      textShadow: isActive ? '0 1px 0 rgba(255, 255, 255, 0.8)' : 'none',
                    }}
                  >
                    {item.label}
                  </span>
                </motion.button>
              )
            })}
          </div>
        )}
      </div>
    </motion.div>
  )
}
