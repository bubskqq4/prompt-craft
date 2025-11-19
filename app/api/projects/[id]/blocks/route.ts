import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { getServiceSupabase } from '@/lib/supabase'

// GET - Get all blocks for a project
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const supabase = getServiceSupabase()
    
    // Get project and verify ownership
    const { data: project, error } = await supabase
      .from('projects')
      .select('workflow')
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (error) throw error

    const blocks = project.workflow?.blocks || []
    return NextResponse.json({ blocks })
  } catch (error) {
    console.error('Error fetching blocks:', error)
    return NextResponse.json({ error: 'Failed to fetch blocks' }, { status: 500 })
  }
}

// POST - Add a new block
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const { type, title, content, position } = body

    if (!type || !title || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const supabase = getServiceSupabase()
    
    // Get current project
    const { data: project, error: fetchError } = await supabase
      .from('projects')
      .select('workflow')
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (fetchError) throw fetchError

    // Create new block
    const newBlock = {
      id: crypto.randomUUID(),
      type,
      title,
      content,
      position: position || (project.workflow?.blocks?.length || 0),
      created_at: new Date().toISOString()
    }

    // Add block to workflow
    const blocks = project.workflow?.blocks || []
    blocks.push(newBlock)

    const updatedWorkflow = {
      ...project.workflow,
      blocks
    }

    // Update project
    const { data, error: updateError } = await supabase
      .from('projects')
      .update({ 
        workflow: updatedWorkflow,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single()

    if (updateError) throw updateError

    return NextResponse.json({ block: newBlock, project: data })
  } catch (error) {
    console.error('Error adding block:', error)
    return NextResponse.json({ error: 'Failed to add block' }, { status: 500 })
  }
}

// PATCH - Update a block
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const { blockId, type, title, content, position } = body

    if (!blockId) {
      return NextResponse.json({ error: 'Block ID required' }, { status: 400 })
    }

    const supabase = getServiceSupabase()
    
    // Get current project
    const { data: project, error: fetchError } = await supabase
      .from('projects')
      .select('workflow')
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (fetchError) throw fetchError

    // Update block
    const blocks = project.workflow?.blocks || []
    const blockIndex = blocks.findIndex((b: any) => b.id === blockId)

    if (blockIndex === -1) {
      return NextResponse.json({ error: 'Block not found' }, { status: 404 })
    }

    blocks[blockIndex] = {
      ...blocks[blockIndex],
      ...(type && { type }),
      ...(title && { title }),
      ...(content && { content }),
      ...(position !== undefined && { position }),
      updated_at: new Date().toISOString()
    }

    const updatedWorkflow = {
      ...project.workflow,
      blocks
    }

    // Update project
    const { data, error: updateError } = await supabase
      .from('projects')
      .update({ 
        workflow: updatedWorkflow,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single()

    if (updateError) throw updateError

    return NextResponse.json({ block: blocks[blockIndex], project: data })
  } catch (error) {
    console.error('Error updating block:', error)
    return NextResponse.json({ error: 'Failed to update block' }, { status: 500 })
  }
}

// DELETE - Remove a block
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const { searchParams } = new URL(request.url)
    const blockId = searchParams.get('blockId')

    if (!blockId) {
      return NextResponse.json({ error: 'Block ID required' }, { status: 400 })
    }

    const supabase = getServiceSupabase()
    
    // Get current project
    const { data: project, error: fetchError } = await supabase
      .from('projects')
      .select('workflow')
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (fetchError) throw fetchError

    // Remove block
    const blocks = (project.workflow?.blocks || []).filter((b: any) => b.id !== blockId)

    const updatedWorkflow = {
      ...project.workflow,
      blocks
    }

    // Update project
    const { data, error: updateError } = await supabase
      .from('projects')
      .update({ 
        workflow: updatedWorkflow,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single()

    if (updateError) throw updateError

    return NextResponse.json({ success: true, project: data })
  } catch (error) {
    console.error('Error deleting block:', error)
    return NextResponse.json({ error: 'Failed to delete block' }, { status: 500 })
  }
}
