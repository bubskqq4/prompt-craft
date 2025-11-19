'use client'

import { useCallback, useState } from 'react'
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Background,
  Controls,
  MiniMap,
  Connection,
  useNodesState,
  useEdgesState,
  MarkerType,
  NodeTypes,
  BackgroundVariant,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Save, Wand2, Trash2, User, Lightbulb, List, FileText, MessageSquare, Target, CheckCircle2, FolderKanban, Sparkles } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import { Dock, DockIcon, DockItem, DockLabel } from '@/components/ui/dock'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import Link from 'next/link'
import BasicModal from '@/components/ui/modal'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { AnimatedCopyButton } from '@/components/ui/animated-copy-button'
import { ProjectSettingsModal } from '@/components/project-settings-modal'
import { Copy, Check, Settings } from 'lucide-react'

// Custom Node Components
function PersonaNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-96 shadow-sm border-2 border-blue-200 bg-white hover:border-blue-300 transition-all">
        <CardHeader className="pb-3 border-b border-blue-100 bg-blue-50">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <User className="h-4 w-4 text-blue-600" />
            <span>Persona</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Role/Character</Label>
            <Input
              value={data.role || ''}
              onChange={(e) => data.onChange?.(data.id, 'role', e.target.value)}
              placeholder="e.g., Expert copywriter, Senior developer..."
              className="text-sm mt-1.5 border-gray-200 focus:border-blue-500"
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-gray-700">Characteristics</Label>
            <Textarea
              value={data.characteristics || ''}
              onChange={(e) => data.onChange?.(data.id, 'characteristics', e.target.value)}
              placeholder="Describe the persona's traits, expertise, style..."
              className="text-sm mt-1.5 border-gray-200 focus:border-blue-500"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function MainIdeaNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-96 shadow-sm border-2 border-purple-200 bg-white hover:border-purple-300 transition-all">
        <CardHeader className="pb-3 border-b border-purple-100 bg-purple-50">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <Lightbulb className="h-4 w-4 text-purple-600" />
            <span>Main Idea</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Core Concept</Label>
            <Textarea
              value={data.concept || ''}
              onChange={(e) => data.onChange?.(data.id, 'concept', e.target.value)}
              placeholder="What is the main goal or task?"
              className="text-sm mt-1.5 border-gray-200 focus:border-purple-500"
              rows={4}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FeaturesNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-96 shadow-sm border-2 border-green-200 bg-white hover:border-green-300 transition-all">
        <CardHeader className="pb-3 border-b border-green-100 bg-green-50">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <List className="h-4 w-4 text-green-600" />
            <span>Features/Requirements</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Key Features</Label>
            <Textarea
              value={data.features || ''}
              onChange={(e) => data.onChange?.(data.id, 'features', e.target.value)}
              placeholder="List specific features, requirements, or constraints..."
              className="text-sm mt-1.5 border-gray-200 focus:border-green-500"
              rows={5}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ContextNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-96 shadow-sm border-2 border-orange-200 bg-white hover:border-orange-300 transition-all">
        <CardHeader className="pb-3 border-b border-orange-100 bg-orange-50">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <FileText className="h-4 w-4 text-orange-600" />
            <span>Context</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Background Information</Label>
            <Textarea
              value={data.context || ''}
              onChange={(e) => data.onChange?.(data.id, 'context', e.target.value)}
              placeholder="Provide relevant context, background, or additional information..."
              className="text-sm mt-1.5 border-gray-200 focus:border-orange-500"
              rows={4}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ToneNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-96 shadow-sm border-2 border-pink-200 bg-white hover:border-pink-300 transition-all">
        <CardHeader className="pb-3 border-b border-pink-100 bg-pink-50">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <MessageSquare className="h-4 w-4 text-pink-600" />
            <span>Tone & Style</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Desired Tone</Label>
            <Input
              value={data.tone || ''}
              onChange={(e) => data.onChange?.(data.id, 'tone', e.target.value)}
              placeholder="e.g., Professional, Casual, Friendly, Technical..."
              className="text-sm mt-1.5 border-gray-200 focus:border-pink-500"
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-gray-700">Style Guidelines</Label>
            <Textarea
              value={data.style || ''}
              onChange={(e) => data.onChange?.(data.id, 'style', e.target.value)}
              placeholder="Describe the writing style, format preferences..."
              className="text-sm mt-1.5 border-gray-200 focus:border-pink-500"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function OutputNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-96 shadow-sm border-2 border-gray-300 bg-white">
        <CardHeader className="pb-3 border-b border-gray-200 bg-gray-50">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <Target className="h-4 w-4 text-gray-700" />
            <span>Expected Output</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Output Format</Label>
            <Textarea
              value={data.format || ''}
              onChange={(e) => data.onChange?.(data.id, 'format', e.target.value)}
              placeholder="Describe the expected output format, structure, length..."
              className="text-sm mt-1.5 border-gray-200 focus:border-gray-900"
              rows={4}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StylingNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-96 shadow-sm border-2 border-purple-200 bg-white hover:border-purple-300 transition-all">
        <CardHeader className="pb-3 border-b border-purple-100 bg-purple-50">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <Sparkles className="h-4 w-4 text-purple-600" />
            <span>Styling & Design</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Reference Website URL</Label>
            <Input
              value={data.websiteUrl || ''}
              onChange={(e) => data.onChange?.(data.id, 'websiteUrl', e.target.value)}
              placeholder="e.g., https://example.com"
              className="text-sm mt-1.5 border-gray-200 focus:border-purple-500"
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-gray-700">Styling Requirements</Label>
            <Textarea
              value={data.styling || ''}
              onChange={(e) => data.onChange?.(data.id, 'styling', e.target.value)}
              placeholder="Describe colors, fonts, layout preferences..."
              className="text-sm mt-1.5 border-gray-200 focus:border-purple-500"
              rows={3}
            />
          </div>
          <div>
            <Label className="text-xs font-semibold text-gray-700">AI Analysis</Label>
            <Textarea
              value={data.aiAnalysis || 'Click "Analyze with AI" to get styling insights...'}
              readOnly
              className="text-sm mt-1.5 border-purple-200 bg-purple-50 font-mono"
              rows={4}
            />
          </div>
          <Button
            onClick={() => data.onAnalyze?.(data.id)}
            disabled={data.isAnalyzing}
            size="sm"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Wand2 className="h-3 w-3 mr-2" />
            {data.isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function ResultNode({ data }: { data: any }) {
  return (
    <div className="relative group">
      <div className="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => data.onDelete?.(data.id)}
          className="bg-black hover:bg-gray-800 text-white rounded-full p-1.5 shadow-sm"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <Card className="w-[500px] shadow-sm border-2 border-emerald-300 bg-emerald-50">
        <CardHeader className="pb-3 border-b border-emerald-200 bg-emerald-100">
          <CardTitle className="text-sm flex items-center gap-2 font-semibold text-gray-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Generated Prompt</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 pt-4">
          <div>
            <Label className="text-xs font-semibold text-gray-700">Complete Prompt</Label>
            <Textarea
              value={data.result || 'Click "Build Ultimate Prompt" to generate...'}
              readOnly
              className="text-sm mt-1.5 border-emerald-200 bg-white font-mono"
              rows={12}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const nodeTypes: NodeTypes = {
  personaNode: PersonaNode,
  mainIdeaNode: MainIdeaNode,
  featuresNode: FeaturesNode,
  contextNode: ContextNode,
  toneNode: ToneNode,
  outputNode: OutputNode,
  stylingNode: StylingNode,
  resultNode: ResultNode,
}

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'resultNode',
    position: { x: 600, y: 300 },
    data: { label: 'Generated Prompt', result: '' },
  },
]

const initialEdges: Edge[] = []

interface VisualPromptBuilderProps {
  projectId?: string
  initialData?: { nodes: Node[]; edges: Edge[] }
}

export function VisualPromptBuilder({ projectId, initialData }: VisualPromptBuilderProps = {}) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialData?.nodes || initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialData?.edges || initialEdges)
  const [promptTitle, setPromptTitle] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalNodeType, setModalNodeType] = useState('')
  const [modalContent, setModalContent] = useState('')
  const [isImproving, setIsImproving] = useState(false)
  const [isResultModalOpen, setIsResultModalOpen] = useState(false)
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const { toast } = useToast()

  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            markerEnd: { type: MarkerType.ArrowClosed },
            animated: true,
          },
          eds
        )
      ),
    [setEdges]
  )

  const updateNodeData = useCallback(
    (nodeId: string, field: string, value: string) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: {
                ...node.data,
                [field]: value,
              },
            }
          }
          return node
        })
      )
    },
    [setNodes]
  )

  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId))
      setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
    },
    [setNodes, setEdges]
  )

  const openNodeModal = (nodeType: string) => {
    setModalNodeType(nodeType)
    setModalContent('')
    setIsModalOpen(true)
  }

  const improveContext = async () => {
    if (!modalContent.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter some content first',
        variant: 'destructive',
      })
      return
    }

    setIsImproving(true)
    try {
      // Call Gemini API to improve content
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBJJGqwaVemrip2Iy4D428jVVEAjcZCLpA`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are an expert content improver. Take this content and enhance it to be more detailed, clear, and effective. Add specific examples and actionable details where appropriate.\n\nOriginal Content:\n${modalContent}\n\nProvide an improved version that is more comprehensive and useful.`
              }]
            }]
          })
        }
      )

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      const improved = data.candidates?.[0]?.content?.parts?.[0]?.text || modalContent

      setModalContent(improved)
      toast({
        title: 'Success',
        description: 'Content improved with Gemini AI',
      })
    } catch (error: any) {
      console.error('Improve error:', error)
      toast({
        title: 'Error',
        description: error.message?.includes('429') 
          ? 'Rate limit reached. Please wait a moment and try again.'
          : 'Failed to improve content',
        variant: 'destructive',
      })
    } finally {
      setIsImproving(false)
    }
  }

  const analyzeStyling = async (nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId)
    if (!node) return

    const websiteUrl = node.data.websiteUrl || ''
    const stylingReqs = node.data.styling || ''

    if (!websiteUrl.trim() && !stylingReqs.trim()) {
      toast({
        title: 'Error',
        description: 'Please provide a website URL or styling requirements',
        variant: 'destructive',
      })
      return
    }

    // Set analyzing state
    setNodes((nds) =>
      nds.map((n) => {
        if (n.id === nodeId) {
          return {
            ...n,
            data: { ...n.data, isAnalyzing: true },
          }
        }
        return n
      })
    )

    try {
      // Call Gemini API to analyze styling
      const prompt = websiteUrl
        ? `You are an expert web designer and UI/UX analyst. Analyze the website at ${websiteUrl} and provide detailed styling recommendations including:
- Color palette and scheme
- Typography (fonts, sizes, hierarchy)
- Layout and spacing patterns
- Visual design elements
- UI components and patterns
- Overall design aesthetic

${stylingReqs ? `Additional requirements: ${stylingReqs}` : ''}

Provide specific, actionable styling guidelines that can be used for implementation.`
        : `You are an expert web designer. Based on these styling requirements, provide detailed design recommendations:

${stylingReqs}

Include:
- Recommended color palette
- Typography suggestions
- Layout patterns
- UI component styles
- Design best practices

Provide specific, actionable styling guidelines.`

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBJJGqwaVemrip2Iy4D428jVVEAjcZCLpA`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }]
          })
        }
      )

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Rate limit reached. Please wait a moment and try again.')
        }
        if (response.status === 503) {
          throw new Error('Gemini service is temporarily unavailable. Please try again in a few moments.')
        }
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      const analysis = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Analysis failed'

      // Update node with analysis
      setNodes((nds) =>
        nds.map((n) => {
          if (n.id === nodeId) {
            return {
              ...n,
              data: { ...n.data, aiAnalysis: analysis, isAnalyzing: false },
            }
          }
          return n
        })
      )

      toast({
        title: 'Success',
        description: 'Styling analysis completed!',
      })
    } catch (error: any) {
      console.error('Analysis error:', error)
      toast({
        title: 'Error',
        description: error.message || 'Failed to analyze styling',
        variant: 'destructive',
      })

      // Reset analyzing state
      setNodes((nds) =>
        nds.map((n) => {
          if (n.id === nodeId) {
            return {
              ...n,
              data: { ...n.data, isAnalyzing: false },
            }
          }
          return n
        })
      )
    }
  }

  const createNodeWithContent = () => {
    if (!modalContent.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter some content',
        variant: 'destructive',
      })
      return
    }

    const nodeData: any = {
      onChange: updateNodeData,
      onDelete: deleteNode,
    }

    // Map content to appropriate fields based on node type
    switch (modalNodeType) {
      case 'persona':
        nodeData.role = modalContent.split('\n')[0] || modalContent
        nodeData.characteristics = modalContent
        break
      case 'idea':
        nodeData.concept = modalContent
        break
      case 'features':
        nodeData.features = modalContent
        break
      case 'context':
        nodeData.context = modalContent
        break
      case 'tone':
        nodeData.tone = modalContent.split('\n')[0] || modalContent
        nodeData.style = modalContent
        break
      case 'styling':
        nodeData.styling = modalContent
        nodeData.websiteUrl = ''
        nodeData.aiAnalysis = ''
        nodeData.isAnalyzing = false
        nodeData.onAnalyze = analyzeStyling
        break
      case 'output':
        nodeData.format = modalContent
        break
    }

    // Map modal node type to actual node type
    const nodeTypeMap: Record<string, string> = {
      'persona': 'personaNode',
      'idea': 'mainIdeaNode',
      'features': 'featuresNode',
      'context': 'contextNode',
      'tone': 'toneNode',
      'styling': 'stylingNode',
      'output': 'outputNode',
    }

    const newNode: Node = {
      id: `${modalNodeType}-${Date.now()}`,
      type: nodeTypeMap[modalNodeType] || 'personaNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: nodeData,
    }

    setNodes((nds) => [...nds, newNode])
    setIsModalOpen(false)
    setModalContent('')
    toast({
      title: 'Success',
      description: 'Node created successfully',
    })
  }

  const addPersonaNode = () => {
    const newNode: Node = {
      id: `persona-${Date.now()}`,
      type: 'personaNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: {
        role: '',
        characteristics: '',
        onChange: updateNodeData,
        onDelete: deleteNode,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const addMainIdeaNode = () => {
    const newNode: Node = {
      id: `idea-${Date.now()}`,
      type: 'mainIdeaNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: {
        concept: '',
        onChange: updateNodeData,
        onDelete: deleteNode,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const addFeaturesNode = () => {
    const newNode: Node = {
      id: `features-${Date.now()}`,
      type: 'featuresNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: {
        features: '',
        onChange: updateNodeData,
        onDelete: deleteNode,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const addContextNode = () => {
    const newNode: Node = {
      id: `context-${Date.now()}`,
      type: 'contextNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: {
        context: '',
        onChange: updateNodeData,
        onDelete: deleteNode,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const addToneNode = () => {
    const newNode: Node = {
      id: `tone-${Date.now()}`,
      type: 'toneNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: {
        tone: '',
        style: '',
        onChange: updateNodeData,
        onDelete: deleteNode,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const addOutputNode = () => {
    const newNode: Node = {
      id: `output-${Date.now()}`,
      type: 'outputNode',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
      data: {
        format: '',
        onChange: updateNodeData,
        onDelete: deleteNode,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }

  const handleSave = async () => {
    if (!projectId) {
      toast({
        title: 'Info',
        description: 'Workflow is auto-saved to your project',
      })
      return
    }

    setIsSaving(true)
    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workflow: { nodes, edges },
        }),
      })

      if (!response.ok) throw new Error('Failed to save')

      toast({
        title: 'Success',
        description: 'Project saved successfully!',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save project',
        variant: 'destructive',
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleExecute = async () => {
    setIsLoading(true)
    try {
      // Collect all structured prompt components
      const personaNodes = nodes.filter((n) => n.type === 'personaNode')
      const mainIdeaNodes = nodes.filter((n) => n.type === 'mainIdeaNode')
      const featuresNodes = nodes.filter((n) => n.type === 'featuresNode')
      const contextNodes = nodes.filter((n) => n.type === 'contextNode')
      const toneNodes = nodes.filter((n) => n.type === 'toneNode')
      const stylingNodes = nodes.filter((n) => n.type === 'stylingNode')
      const outputNodes = nodes.filter((n) => n.type === 'outputNode')

      // Build the ultimate prompt
      let ultimatePrompt = ''

      // Add Persona
      if (personaNodes.length > 0) {
        ultimatePrompt += '=== PERSONA ===\n'
        personaNodes.forEach((node) => {
          if (node.data.role) ultimatePrompt += `Role: ${node.data.role}\n`
          if (node.data.characteristics) ultimatePrompt += `Characteristics: ${node.data.characteristics}\n`
        })
        ultimatePrompt += '\n'
      }

      // Add Main Idea
      if (mainIdeaNodes.length > 0) {
        ultimatePrompt += '=== MAIN OBJECTIVE ===\n'
        mainIdeaNodes.forEach((node) => {
          if (node.data.concept) ultimatePrompt += `${node.data.concept}\n`
        })
        ultimatePrompt += '\n'
      }

      // Add Features/Requirements
      if (featuresNodes.length > 0) {
        ultimatePrompt += '=== REQUIREMENTS ===\n'
        featuresNodes.forEach((node) => {
          if (node.data.features) ultimatePrompt += `${node.data.features}\n`
        })
        ultimatePrompt += '\n'
      }

      // Add Context
      if (contextNodes.length > 0) {
        ultimatePrompt += '=== CONTEXT ===\n'
        contextNodes.forEach((node) => {
          if (node.data.context) ultimatePrompt += `${node.data.context}\n`
        })
        ultimatePrompt += '\n'
      }

      // Add Tone & Style
      if (toneNodes.length > 0) {
        ultimatePrompt += '=== TONE & STYLE ===\n'
        toneNodes.forEach((node) => {
          if (node.data.tone) ultimatePrompt += `Tone: ${node.data.tone}\n`
          if (node.data.style) ultimatePrompt += `Style: ${node.data.style}\n`
        })
        ultimatePrompt += '\n'
      }

      // Add Styling & Design
      if (stylingNodes.length > 0) {
        ultimatePrompt += '=== STYLING & DESIGN ===\n'
        stylingNodes.forEach((node) => {
          if (node.data.websiteUrl) ultimatePrompt += `Reference Website: ${node.data.websiteUrl}\n`
          if (node.data.styling) ultimatePrompt += `Styling Requirements: ${node.data.styling}\n`
          if (node.data.aiAnalysis) ultimatePrompt += `AI Analysis:\n${node.data.aiAnalysis}\n`
        })
        ultimatePrompt += '\n'
      }

      // Add Expected Output
      if (outputNodes.length > 0) {
        ultimatePrompt += '=== EXPECTED OUTPUT ===\n'
        outputNodes.forEach((node) => {
          if (node.data.format) ultimatePrompt += `${node.data.format}\n`
        })
      }

      // Call Gemini Flash 2.5 API to enhance the prompt
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBJJGqwaVemrip2Iy4D428jVVEAjcZCLpA`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `You are an expert prompt engineer. Take this structured prompt and enhance it to be more effective, clear, and comprehensive. Make it production-ready and optimized for AI models.\n\nOriginal Prompt:\n${ultimatePrompt}\n\nProvide an enhanced, professional version that maintains all the key information but improves clarity, structure, and effectiveness.`
              }]
            }]
          })
        }
      )

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Rate limit reached. Please wait a moment and try again.')
        }
        if (response.status === 503) {
          throw new Error('Gemini service is temporarily unavailable. Please try again in a few moments.')
        }
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()
      const enhancedPrompt = data.candidates?.[0]?.content?.parts?.[0]?.text || ultimatePrompt

      // Update result node
      setNodes((nds) =>
        nds.map((node) => {
          if (node.type === 'resultNode') {
            return {
              ...node,
              data: {
                ...node.data,
                result: enhancedPrompt || 'Add some nodes to build your prompt!',
              },
            }
          }
          return node
        })
      )

      // Show in modal
      setGeneratedPrompt(enhancedPrompt)
      setIsResultModalOpen(true)

      toast({
        title: 'Success',
        description: 'AI-enhanced prompt generated successfully!',
      })
    } catch (error: any) {
      console.error('Generate error:', error)
      toast({
        title: 'Error',
        description: error.message || 'Failed to generate prompt',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Add onChange and onDelete to existing nodes
  const nodesWithHandlers = nodes.map((node) => ({
    ...node,
    data: {
      ...node.data,
      onChange: updateNodeData,
      onDelete: deleteNode,
      onAnalyze: node.type === 'stylingNode' ? analyzeStyling : undefined,
    },
  }))

  return (
    <div className="h-screen flex flex-col">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 shadow-sm p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <Breadcrumb>
            <BreadcrumbList className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 shadow-sm">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard/projects" className="flex items-center gap-1.5">
                    <FolderKanban className="h-4 w-4" />
                    <span>Projects</span>
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="font-semibold">
                  {promptTitle || 'Untitled Workflow'}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="flex-1 min-w-[200px]">
            <Input
              placeholder="Name your workflow..."
              value={promptTitle}
              onChange={(e) => setPromptTitle(e.target.value)}
              className="max-w-md border-gray-200 focus:border-gray-900 focus:ring-gray-900"
            />
          </div>

          <Dock className="items-end">
            <button onClick={() => openNodeModal('persona')} className="border-0 bg-transparent p-0">
              <DockItem className="aspect-square rounded-full bg-blue-100 dark:bg-blue-900 cursor-pointer">
                <DockLabel>Persona</DockLabel>
                <DockIcon><User className="h-full w-full text-blue-600 dark:text-blue-300" /></DockIcon>
              </DockItem>
            </button>
            <button onClick={() => openNodeModal('idea')} className="border-0 bg-transparent p-0">
              <DockItem className="aspect-square rounded-full bg-purple-100 dark:bg-purple-900 cursor-pointer">
                <DockLabel>Main Idea</DockLabel>
                <DockIcon><Lightbulb className="h-full w-full text-purple-600 dark:text-purple-300" /></DockIcon>
              </DockItem>
            </button>
            <button onClick={() => openNodeModal('features')} className="border-0 bg-transparent p-0">
              <DockItem className="aspect-square rounded-full bg-green-100 dark:bg-green-900 cursor-pointer">
                <DockLabel>Features</DockLabel>
                <DockIcon><List className="h-full w-full text-green-600 dark:text-green-300" /></DockIcon>
              </DockItem>
            </button>
            <button onClick={() => openNodeModal('context')} className="border-0 bg-transparent p-0">
              <DockItem className="aspect-square rounded-full bg-orange-100 dark:bg-orange-900 cursor-pointer">
                <DockLabel>Context</DockLabel>
                <DockIcon><FileText className="h-full w-full text-orange-600 dark:text-orange-300" /></DockIcon>
              </DockItem>
            </button>
            <button onClick={() => openNodeModal('tone')} className="border-0 bg-transparent p-0">
              <DockItem className="aspect-square rounded-full bg-pink-100 dark:bg-pink-900 cursor-pointer">
                <DockLabel>Tone</DockLabel>
                <DockIcon><MessageSquare className="h-full w-full text-pink-600 dark:text-pink-300" /></DockIcon>
              </DockItem>
            </button>
            <button onClick={() => openNodeModal('styling')} className="border-0 bg-transparent p-0">
              <DockItem className="aspect-square rounded-full bg-purple-100 dark:bg-purple-900 cursor-pointer">
                <DockLabel>Styling</DockLabel>
                <DockIcon><Sparkles className="h-full w-full text-purple-600 dark:text-purple-300" /></DockIcon>
              </DockItem>
            </button>
            <button onClick={() => openNodeModal('output')} className="border-0 bg-transparent p-0">
              <DockItem className="aspect-square rounded-full bg-gray-100 dark:bg-gray-800 cursor-pointer">
                <DockLabel>Output</DockLabel>
                <DockIcon><Target className="h-full w-full text-gray-600 dark:text-gray-300" /></DockIcon>
              </DockItem>
            </button>
          </Dock>

          <div className="flex gap-2 ml-auto">
            <Button 
              onClick={() => setIsSettingsOpen(true)}
              size="sm"
              variant="outline"
              className="border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 font-medium"
            >
              <Settings className="h-4 w-4 mr-1" />
              Settings
            </Button>
            <Button 
              onClick={handleSave} 
              disabled={isSaving || isLoading} 
              size="sm"
              variant="outline"
              className="border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900 font-medium"
            >
              <Save className="h-4 w-4 mr-1" />
              {isSaving ? 'Saving...' : projectId ? 'Save Project' : 'Save Workflow'}
            </Button>
            <RainbowButton 
              onClick={handleExecute} 
              disabled={isLoading}
              className="h-9 px-4 text-sm font-semibold"
            >
              {isLoading ? (
                <>
                  <Wand2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Build Ultimate Prompt
                </>
              )}
            </RainbowButton>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodesWithHandlers}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-gray-50"
        >
          <Background 
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="#d1d5db"
          />
          <Controls className="bg-white border border-gray-200 rounded-lg shadow-sm" />
          <MiniMap 
            className="bg-white border border-gray-200 rounded-lg shadow-sm"
            nodeColor={(node) => {
              if (node.type === 'promptNode') return '#111827'
              if (node.type === 'variableNode') return '#4b5563'
              if (node.type === 'outputNode') return '#6b7280'
              return '#9ca3af'
            }}
          />
        </ReactFlow>
      </div>

      {/* Node Creation Modal */}
      <BasicModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Add ${modalNodeType.charAt(0).toUpperCase() + modalNodeType.slice(1)} Node`}
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">
              Enter content for this node
            </Label>
            <Textarea
              value={modalContent}
              onChange={(e) => setModalContent(e.target.value)}
              placeholder={`Describe your ${modalNodeType}...`}
              className="min-h-[200px] text-sm border-gray-200 focus:border-gray-900"
              rows={8}
            />
          </div>

          <div className="flex gap-2 justify-between">
            <Button
              onClick={improveContext}
              disabled={isImproving || !modalContent.trim()}
              variant="outline"
              className="border-purple-200 text-purple-700 hover:bg-purple-50"
            >
              {isImproving ? (
                <>
                  <Wand2 className="h-4 w-4 mr-2 animate-spin" />
                  Improving...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Improve with AI
                </>
              )}
            </Button>

            <div className="flex gap-2">
              <Button
                onClick={() => setIsModalOpen(false)}
                variant="outline"
                className="border-gray-200"
              >
                Cancel
              </Button>
              <Button
                onClick={createNodeWithContent}
                className="bg-black hover:bg-gray-800 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Node
              </Button>
            </div>
          </div>
        </div>
      </BasicModal>

      {/* AI-Generated Result Modal */}
      <BasicModal
        isOpen={isResultModalOpen}
        onClose={() => setIsResultModalOpen(false)}
        title="🎉 AI-Enhanced Ultimate Prompt"
        size="full"
      >
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              ✨ Your prompt has been enhanced by <strong>Gemini Flash 2.5</strong> for maximum effectiveness!
            </p>
          </div>

          <div className="relative">
            <Label className="text-sm font-semibold text-gray-700 mb-2 block">
              Enhanced Prompt
            </Label>
            <Textarea
              value={generatedPrompt}
              readOnly
              className="min-h-[400px] text-sm border-gray-200 bg-white font-mono pr-12"
              rows={20}
            />
            <div className="absolute top-10 right-2">
              <AnimatedCopyButton
                textToCopy={generatedPrompt}
                onCopy={() => {
                  toast({
                    title: 'Copied!',
                    description: 'Prompt copied to clipboard',
                  })
                }}
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-4 border-t">
            <Button
              onClick={() => setIsResultModalOpen(false)}
              variant="outline"
              className="border-gray-200"
            >
              Close
            </Button>
            <RainbowButton
              onClick={async () => {
                await navigator.clipboard.writeText(generatedPrompt)
                toast({
                  title: 'Copied!',
                  description: 'Prompt copied to clipboard',
                })
              }}
              className="h-9 px-6"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy to Clipboard
            </RainbowButton>
          </div>
        </div>
      </BasicModal>

      {/* Project Settings Modal */}
      <ProjectSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        projectId={projectId}
      />
    </div>
  )
}
