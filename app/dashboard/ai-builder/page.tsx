'use client'

import { useState } from 'react'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { Sparkles, Wand2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import { useRouter } from 'next/navigation'
import { PromptInputBox } from '@/components/ui/ai-prompt-box'

export default function AIBuilderPage() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: 'Error',
        description: 'Please describe what you want to build',
        variant: 'destructive'
      })
      return
    }

    setIsGenerating(true)
    try {
      // Call Gemini API to generate prompt
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBJJGqwaVemrip2Iy4D428jVVEAjcZCLpA`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Create a prompt workflow for: "${prompt}"\n\nGenerate 4-6 nodes with REAL content. Each "content" field must contain actual detailed text specific to the request - NOT generic instructions or placeholders.\n\nFor example, if the request is "blog post about AI":\n- Context node content: "You are writing a blog post about artificial intelligence. The target audience is tech-savvy professionals interested in AI trends. The post should be informative, engaging, and approximately 800-1000 words."\n- Instruction node content: "Start with a compelling hook about recent AI developments. Include sections on: current AI applications, future predictions, ethical considerations, and practical tips. Use clear headings and maintain an authoritative yet accessible tone."\n\nReturn ONLY valid JSON:\n{\n  "nodes": [\n    {"id": "1", "type": "contextNode", "position": {"x": 100, "y": 100}, "data": {"label": "Context", "content": "Write 3-5 complete sentences of actual context here"}},\n    {"id": "2", "type": "instructionNode", "position": {"x": 100, "y": 250}, "data": {"label": "Instructions", "content": "Write 4-6 complete sentences of actual instructions here"}},\n    {"id": "3", "type": "exampleNode", "position": {"x": 100, "y": 400}, "data": {"label": "Example", "content": "Write a complete real example here"}},\n    {"id": "4", "type": "resultNode", "position": {"x": 100, "y": 550}, "data": {"label": "Expected Output", "content": "Write 3-4 complete sentences describing the expected result"}}\n  ],\n  "edges": [\n    {"id": "e1-2", "source": "1", "target": "2"},\n    {"id": "e2-3", "source": "2", "target": "3"},\n    {"id": "e3-4", "source": "3", "target": "4"}\n  ]\n}\n\nCRITICAL: DO NOT include phrases like "Provide relevant context" or "additional information". Write the ACTUAL content based on "${prompt}".`
              }]
            }]
          })
        }
      )

      if (!response.ok) throw new Error('Failed to generate prompt')

      const data = await response.json()
      const promptText = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
      
      // Extract JSON from response
      const jsonMatch = promptText.match(/\{[\s\S]*\}/)
      if (!jsonMatch) throw new Error('Invalid prompt generated')
      
      const promptData = JSON.parse(jsonMatch[0])
      
      // Create project with generated prompt
      const projectResponse = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: promptData.title || `AI Generated: ${prompt.substring(0, 50)}...`,
          description: promptData.description || `Auto-generated prompt from: ${prompt}`,
          workflow: promptData // Store prompt data in workflow field for now
        })
      })

      if (!projectResponse.ok) throw new Error('Failed to create project')

      const project = await projectResponse.json()
      
      toast({
        title: 'Success!',
        description: 'AI prompt generated successfully'
      })

      // Redirect to chat interface with prompt preview
      router.push(`/dashboard/chat?project=${project.id}`)
    } catch (error: any) {
      console.error('Generation error:', error)
      toast({
        title: 'Error',
        description: error.message || 'Failed to generate workflow',
        variant: 'destructive'
      })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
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
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-4 py-2 rounded-full mb-4 shadow-sm">
              <Wand2 className="h-4 w-4" />
              <span className="text-sm font-medium">AI Prompt Generator</span>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 bg-clip-text text-transparent mb-4">
              Build Prompts with AI
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Describe what you want to create, and AI will generate a structured prompt with custom blocks
            </p>
          </div>

          {/* AI Prompt Input Box */}
          <div className="mb-12">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Describe Your Prompt</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Tell the AI what kind of prompt you need. Be specific about your goals and requirements.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <PromptInputBox
                onSend={(message, files) => {
                  setPrompt(message)
                  handleGenerate()
                }}
                isLoading={isGenerating}
                placeholder="Example: Create a prompt for generating product descriptions with sections for brand voice, key features, SEO keywords, and call-to-action..."
              />
              <p className="text-xs text-gray-500 mt-3 text-center flex items-center justify-center gap-1">
                <span>💡 Tip: Press</span>
                <kbd className="px-1.5 py-0.5 text-xs bg-white border border-gray-300 rounded shadow-sm">Enter</kbd>
                <span>to generate, or</span>
                <kbd className="px-1.5 py-0.5 text-xs bg-white border border-gray-300 rounded shadow-sm">Shift + Enter</kbd>
                <span>for new line</span>
              </p>
            </div>
          </div>

          {/* Examples */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Example Prompts</h2>
              <p className="text-gray-600">Click any example to get started quickly</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Create a prompt for writing blog posts with sections for SEO keywords, tone guidelines, and formatting rules",
                "Build a customer support prompt with blocks for empathy, solution steps, and follow-up actions",
                "Design a social media content prompt with brand voice, hashtags, and engagement strategies",
                "Generate a code documentation prompt with sections for examples, best practices, and API references"
              ].map((example, i) => (
                <Card
                  key={i}
                  className="cursor-pointer hover:border-purple-300 hover:shadow-lg transition-all duration-200 bg-white/80 backdrop-blur-sm border-gray-200"
                  onClick={() => setPrompt(example)}
                >
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-700 leading-relaxed">{example}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
