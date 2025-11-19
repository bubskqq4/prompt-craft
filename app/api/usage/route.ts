import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { getServiceSupabase, UsageTracking } from '@/lib/supabase'

export async function GET(request: Request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get('days') || '30')

    const supabase = getServiceSupabase()
    
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const { data, error } = await supabase
      .from('usage_tracking')
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: false })

    if (error) throw error

    // Aggregate usage statistics
    const stats = {
      total_actions: data.length,
      prompts_created: data.filter((u: UsageTracking) => u.action_type === 'prompt_created').length,
      prompts_executed: data.filter((u: UsageTracking) => u.action_type === 'prompt_executed').length,
      api_calls: data.filter((u: UsageTracking) => u.action_type === 'api_call').length,
    }

    // Get today's usage for limits
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const todayUsage = data.filter((u: UsageTracking) => 
      new Date(u.created_at) >= today
    )

    const todayStats = {
      api_calls_today: todayUsage.filter((u: UsageTracking) => u.action_type === 'api_call').length,
      prompts_created_today: todayUsage.filter((u: UsageTracking) => u.action_type === 'prompt_created').length,
    }

    return NextResponse.json({ 
      usage: data,
      stats,
      todayStats
    })
  } catch (error) {
    console.error('Error fetching usage:', error)
    return NextResponse.json(
      { error: 'Failed to fetch usage' },
      { status: 500 }
    )
  }
}
