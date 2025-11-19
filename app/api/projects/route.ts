import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { getServiceSupabase } from '@/lib/supabase'
import crypto from 'crypto'

export async function GET() {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = getServiceSupabase()
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth()
    console.log('Creating project for user:', userId)

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, name, description, workflow } = body
    console.log('Project data:', { id, name, description, hasWorkflow: !!workflow })

    if (!name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const supabase = getServiceSupabase()
    console.log('Supabase client created')

    const projectData: any = {
      id: id || crypto.randomUUID(), // Generate UUID if not provided
      user_id: userId,
      name,
      description: description || null,
      workflow: workflow || { nodes: [], edges: [] }, // Use provided workflow or empty
    }

    const { data, error } = await supabase
      .from('projects')
      .insert(projectData)
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      throw error
    }

    console.log('Project created successfully:', data)
    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Error creating project:', error)
    return NextResponse.json({ 
      error: 'Failed to create project',
      details: error.message || error.toString()
    }, { status: 500 })
  }
}
