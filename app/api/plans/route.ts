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
      .from('user_plans')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error && error.code !== 'PGRST116') {
      throw error
    }

    // If no plan exists, create a free plan
    if (!data) {
      const { data: newPlan, error: createError } = await supabase
        .from('user_plans')
        .insert({
          user_id: userId,
          plan_type: 'free',
          prompts_limit: 10,
          api_calls_limit: 100,
        })
        .select()
        .single()

      if (createError) throw createError

      return NextResponse.json({ plan: newPlan })
    }

    return NextResponse.json({ plan: data })
  } catch (error) {
    console.error('Error fetching plan:', error)
    return NextResponse.json(
      { error: 'Failed to fetch plan' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { planType } = body

    if (!['free', 'pro', 'enterprise'].includes(planType)) {
      return NextResponse.json(
        { error: 'Invalid plan type' },
        { status: 400 }
      )
    }

    // Define plan limits
    const planLimits = {
      free: { prompts_limit: 10, api_calls_limit: 100 },
      pro: { prompts_limit: 100, api_calls_limit: 1000 },
      enterprise: { prompts_limit: -1, api_calls_limit: -1 }, // unlimited
    }

    const limits = planLimits[planType as keyof typeof planLimits]

    const supabase = getServiceSupabase()
    const { data, error } = await supabase
      .from('user_plans')
      .update({
        plan_type: planType,
        ...limits,
      })
      .eq('user_id', userId)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ plan: data })
  } catch (error) {
    console.error('Error updating plan:', error)
    return NextResponse.json(
      { error: 'Failed to update plan' },
      { status: 500 }
    )
  }
}
