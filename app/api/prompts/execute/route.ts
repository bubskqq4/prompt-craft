import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { getServiceSupabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { content, variables, promptId } = body

    if (!content) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const supabase = getServiceSupabase()

    // Check user's plan and API call limits
    const { data: userPlan } = await supabase
      .from('user_plans')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (userPlan) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      const { count } = await supabase
        .from('usage_tracking')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('action_type', 'api_call')
        .gte('created_at', today.toISOString())

      if (count && count >= userPlan.api_calls_limit) {
        return NextResponse.json(
          { error: 'API call limit reached for today. Please upgrade your plan.' },
          { status: 403 }
        )
      }
    }

    // Replace variables in content
    let processedContent = content
    if (variables) {
      Object.entries(variables).forEach(([key, value]) => {
        const regex = new RegExp(`\\{${key}\\}`, 'g')
        processedContent = processedContent.replace(regex, String(value))
      })
    }

    // Track usage
    await supabase.from('usage_tracking').insert({
      user_id: userId,
      prompt_id: promptId || null,
      action_type: 'prompt_executed',
      metadata: { 
        content_length: processedContent.length,
        variables_count: variables ? Object.keys(variables).length : 0
      },
    })

    // Track API call
    await supabase.from('usage_tracking').insert({
      user_id: userId,
      action_type: 'api_call',
      metadata: { endpoint: '/api/prompts/execute' },
    })

    return NextResponse.json({ 
      result: processedContent,
      success: true 
    })
  } catch (error) {
    console.error('Error executing prompt:', error)
    return NextResponse.json(
      { error: 'Failed to execute prompt' },
      { status: 500 }
    )
  }
}
