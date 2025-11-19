import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { getServiceSupabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = getServiceSupabase()
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json({ prompts: data })
  } catch (error) {
    console.error('Error fetching prompts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch prompts' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, content, variables } = body

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      )
    }

    const supabase = getServiceSupabase()

    // Check user's plan and usage limits
    const { data: userPlan } = await supabase
      .from('user_plans')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (userPlan) {
      const { count } = await supabase
        .from('prompts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)

      if (count && count >= userPlan.prompts_limit) {
        return NextResponse.json(
          { error: 'Prompt limit reached. Please upgrade your plan.' },
          { status: 403 }
        )
      }
    }

    // Create prompt
    const { data, error } = await supabase
      .from('prompts')
      .insert({
        user_id: userId,
        title,
        content,
        variables: variables || {},
      })
      .select()
      .single()

    if (error) throw error

    // Track usage
    await supabase.from('usage_tracking').insert({
      user_id: userId,
      prompt_id: data.id,
      action_type: 'prompt_created',
      metadata: { title },
    })

    return NextResponse.json({ prompt: data })
  } catch (error) {
    console.error('Error creating prompt:', error)
    return NextResponse.json(
      { error: 'Failed to create prompt' },
      { status: 500 }
    )
  }
}
