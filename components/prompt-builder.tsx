'use client'

import { useState } from 'react'
import { usePromptBuilder } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Trash2, Save, Play } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

export function PromptBuilder() {
  const { title, content, variables, setTitle, setContent, addVariable, updateVariable, removeVariable, reset } = usePromptBuilder()
  const { toast } = useToast()
  const [newVarKey, setNewVarKey] = useState('')
  const [newVarType, setNewVarType] = useState<'text' | 'number' | 'select'>('text')
  const [isLoading, setIsLoading] = useState(false)

  const handleAddVariable = () => {
    if (!newVarKey.trim()) {
      toast({
        title: 'Error',
        description: 'Variable key cannot be empty',
        variant: 'destructive',
      })
      return
    }

    addVariable({
      key: newVarKey,
      value: '',
      type: newVarType,
      options: newVarType === 'select' ? [] : undefined,
    })
    setNewVarKey('')
  }

  const handleSavePrompt = async () => {
    if (!title.trim() || !content.trim()) {
      toast({
        title: 'Error',
        description: 'Title and content are required',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          content,
          variables: variables.reduce((acc, v) => ({ ...acc, [v.key]: v.value }), {}),
        }),
      })

      if (!response.ok) throw new Error('Failed to save prompt')

      toast({
        title: 'Success',
        description: 'Prompt saved successfully',
      })
      reset()
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save prompt',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleExecutePrompt = async () => {
    if (!content.trim()) {
      toast({
        title: 'Error',
        description: 'Content is required',
        variant: 'destructive',
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/prompts/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          variables: variables.reduce((acc, v) => ({ ...acc, [v.key]: v.value }), {}),
        }),
      })

      if (!response.ok) throw new Error('Failed to execute prompt')

      const data = await response.json()
      toast({
        title: 'Success',
        description: 'Prompt executed successfully',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to execute prompt',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Build Your Prompt</CardTitle>
          <CardDescription>Create and customize your AI prompt with variables</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Prompt Title</Label>
            <Input
              id="title"
              placeholder="Enter prompt title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Prompt Content</Label>
            <Textarea
              id="content"
              placeholder="Enter your prompt here. Use {variableName} for variables."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Variables</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Variable key"
                  value={newVarKey}
                  onChange={(e) => setNewVarKey(e.target.value)}
                  className="w-32"
                />
                <select
                  value={newVarType}
                  onChange={(e) => setNewVarType(e.target.value as any)}
                  className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="text">Text</option>
                  <option value="number">Number</option>
                  <option value="select">Select</option>
                </select>
                <Button size="sm" onClick={handleAddVariable}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {variables.map((variable, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    placeholder="Key"
                    value={variable.key}
                    onChange={(e) =>
                      updateVariable(index, { ...variable, key: e.target.value })
                    }
                    className="w-32"
                  />
                  <Input
                    placeholder="Value"
                    type={variable.type === 'number' ? 'number' : 'text'}
                    value={variable.value}
                    onChange={(e) =>
                      updateVariable(index, { ...variable, value: e.target.value })
                    }
                  />
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => removeVariable(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSavePrompt} disabled={isLoading} className="flex-1">
              <Save className="mr-2 h-4 w-4" />
              Save Prompt
            </Button>
            <Button onClick={handleExecutePrompt} disabled={isLoading} variant="secondary" className="flex-1">
              <Play className="mr-2 h-4 w-4" />
              Execute
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>See how your prompt will look</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-muted p-4">
            <h3 className="font-semibold mb-2">{title || 'Untitled Prompt'}</h3>
            <div className="whitespace-pre-wrap text-sm">
              {content || 'Your prompt content will appear here...'}
            </div>
            {variables.length > 0 && (
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm font-medium mb-2">Variables:</p>
                <div className="space-y-1">
                  {variables.map((v, i) => (
                    <div key={i} className="text-sm">
                      <span className="font-mono text-primary">{`{${v.key}}`}</span>
                      {' = '}
                      <span className="text-muted-foreground">{v.value || '(empty)'}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
