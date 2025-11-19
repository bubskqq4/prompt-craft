'use client'

import { useState, useEffect } from 'react'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Sparkles, Send, Loader2, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PromptInputBox } from '@/components/ui/ai-prompt-box'
import { useToast } from '@/components/ui/use-toast'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const searchParams = useSearchParams()
  const projectId = searchParams.get('project')
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [project, setProject] = useState<any>(null)
  const [previewWidth, setPreviewWidth] = useState(50) // 50% of screen
  const [isResizing, setIsResizing] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (projectId) {
      loadProject()
    }
  }, [projectId])

  const loadProject = async () => {
    try {
      const response = await fetch(`/api/projects/${projectId}`)
      if (response.ok) {
        const data = await response.json()
        setProject(data)
        // Add initial message
        setMessages([{
          id: '1',
          role: 'assistant',
          content: `I've created your prompt: "${data.name}". You can see the live preview on the right. How would you like to refine it?`,
          timestamp: new Date()
        }])
      }
    } catch (error) {
      console.error('Error loading project:', error)
      toast({
        title: 'Error',
        description: 'Failed to load project',
        variant: 'destructive'
      })
    }
  }

  const handleSendMessage = async (message: string, files?: File[]) => {
    if (!message.trim() || !project) {
      console.log('Cannot send message:', { hasMessage: !!message.trim(), hasProject: !!project })
      return
    }

    console.log('Sending message:', message)
    console.log('Current project:', project)

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      // Get current workflow
      const currentNodes = project.workflow?.nodes || []
      const currentEdges = project.workflow?.edges || []
      console.log('Current nodes:', currentNodes)
      console.log('Current edges:', currentEdges)
      
      // Call Gemini API to refine the workflow
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBJJGqwaVemrip2Iy4D428jVVEAjcZCLpA`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Update this workflow based on user request.\n\nCurrent workflow:\nNodes: ${JSON.stringify(currentNodes)}\nEdges: ${JSON.stringify(currentEdges)}\n\nUser request: ${message}\n\nGenerate updated workflow with DETAILED content in each node. Return ONLY valid JSON:\n{\n  "nodes": [\n    {"id": "1", "type": "contextNode", "position": {"x": 100, "y": 100}, "data": {"label": "Node Title", "content": "Write 3-5 sentences of detailed, specific content here. Not placeholders - actual useful content."}}\n  ],\n  "edges": [\n    {"id": "e1-2", "source": "1", "target": "2"}\n  ]\n}\n\nIMPORTANT: Fill "content" fields with REAL detailed content (minimum 3 sentences). Don't use placeholders.\n\nNode types: contextNode, instructionNode, exampleNode, styleNode, resultNode\nMaintain logical flow with proper connections.`
              }]
            }]
          })
        }
      )

      if (!response.ok) throw new Error('Failed to refine prompt')

      const data = await response.json()
      const promptText = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
      console.log('AI response:', promptText)
      
      // Extract JSON from response
      const jsonMatch = promptText.match(/\{[\s\S]*\}/)
      if (!jsonMatch) throw new Error('Invalid response from AI')
      
      const updatedPrompt = JSON.parse(jsonMatch[0])
      console.log('Updated prompt:', updatedPrompt)

      // Update the project
      console.log('Updating project:', project.id)
      const updateResponse = await fetch(`/api/projects/${project.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: updatedPrompt.title || project.name,
          description: updatedPrompt.description || project.description,
          workflow: updatedPrompt
        })
      })

      if (!updateResponse.ok) {
        const errorText = await updateResponse.text()
        console.error('Update failed:', errorText)
        throw new Error('Failed to update project')
      }

      const updatedProject = await updateResponse.json()
      console.log('Project updated successfully:', updatedProject)
      setProject(updatedProject)

      // Reload iframe
      const iframe = document.getElementById('project-preview') as HTMLIFrameElement
      if (iframe) {
        console.log('Reloading iframe')
        iframe.src = iframe.src
      }
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I've updated your prompt based on your request. The changes are now live in the preview.`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
      console.log('Assistant message added')

      toast({
        title: 'Updated!',
        description: 'Prompt has been refined successfully'
      })
    } catch (error: any) {
      console.error('Error refining prompt:', error)
      toast({
        title: 'Error',
        description: error.message || 'Failed to refine prompt',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleMouseDown = () => {
    setIsResizing(true)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing) return
    const newWidth = ((window.innerWidth - e.clientX) / window.innerWidth) * 100
    if (newWidth >= 30 && newWidth <= 70) {
      setPreviewWidth(newWidth)
    }
  }

  const handleMouseUp = () => {
    setIsResizing(false)
  }

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isResizing])

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex flex-col ${isResizing ? 'select-none' : ''}`}>
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Prompt Builder</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link href="/dashboard/projects">
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">My Projects</Button>
            </Link>
            <Link href="/dashboard/ai-builder">
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">AI Builder</Button>
            </Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      {/* Main Content - Split View */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Activity Log - Left */}
        <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-white" style={{ width: `${100 - previewWidth}%` }}>
          {/* Activity Header */}
          <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm px-6 py-4">
            <h3 className="text-lg font-bold text-gray-900">Activity Log</h3>
            <p className="text-xs text-gray-500 mt-1">Project generation history</p>
          </div>
          
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 mb-4">
                    <Sparkles className="h-8 w-8 text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Created</h2>
                  <p className="text-gray-600">View your live project preview on the right</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                          : 'bg-white border border-gray-200 text-gray-900 shadow-sm'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                      <p className={`text-xs mt-1 ${msg.role === 'user' ? 'text-purple-100' : 'text-gray-500'}`}>
                        {msg.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 bg-white/80 backdrop-blur-sm p-6">
            <div className="max-w-3xl mx-auto">
              <PromptInputBox
                onSend={handleSendMessage}
                isLoading={isLoading}
                placeholder="Ask me to refine your prompt, add changes, or discuss the project..."
              />
            </div>
          </div>
        </div>

        {/* Resize Handle */}
        <div
          className={`w-1 bg-gray-200 hover:bg-purple-400 cursor-col-resize transition-colors ${isResizing ? 'bg-purple-500' : ''}`}
          onMouseDown={handleMouseDown}
          style={{ cursor: 'col-resize' }}
        />

        {/* Live Preview - Right */}
        <div className="border-l border-gray-200 bg-white flex flex-col" style={{ width: `${previewWidth}%` }}>
          {/* Preview Header */}
          <div className="border-b border-gray-200 bg-white px-6 py-4">
            <h3 className="text-lg font-bold text-gray-900">Live Preview</h3>
            <p className="text-xs text-gray-500 mt-1">Real-time project view</p>
          </div>

          {project ? (
            <div className="flex-1 flex flex-col">
              {/* Project URL Bar */}
              <div className="border-b border-gray-200 bg-gray-50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-white px-3 py-2 rounded-lg text-xs text-gray-800 overflow-x-auto border border-gray-200 font-mono">
                    {typeof window !== 'undefined' ? `${window.location.origin}/dashboard/projects/${project.id}` : ''}
                  </code>
                  <Button
                    onClick={() => {
                      const url = `${window.location.origin}/dashboard/projects/${project.id}`
                      navigator.clipboard.writeText(url)
                      toast({
                        title: 'Copied!',
                        description: 'URL copied to clipboard'
                      })
                    }}
                    variant="outline"
                    size="sm"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <a
                    href={`/dashboard/projects/${project.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                      Open →
                    </Button>
                  </a>
                </div>
              </div>

              {/* Browser Window Controls */}
              <div className="bg-gray-100 border-b border-gray-200 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <span className="text-xs text-gray-600 font-mono ml-2">
                    {project.name}
                  </span>
                </div>
                <Button
                  onClick={() => {
                    const iframe = document.getElementById('project-preview') as HTMLIFrameElement
                    if (iframe) {
                      iframe.src = iframe.src
                    }
                  }}
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 text-xs"
                >
                  ↻ Refresh
                </Button>
              </div>

              {/* Iframe Preview */}
              <div className="flex-1 bg-white relative">
                <iframe
                  id="project-preview"
                  src={`/dashboard/projects/${project.id}`}
                  className="w-full h-full border-0"
                  title="Project Preview"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-gray-500">No project loaded</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
