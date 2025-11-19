import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key
export const getServiceSupabase = () => {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  return createClient(supabaseUrl, serviceRoleKey)
}

// Database types
export interface Project {
  id: string
  user_id: string
  name: string
  description?: string
  workflow: {
    nodes: any[]
    edges: any[]
  }
  created_at: string
  updated_at: string
}

export interface Prompt {
  id: string
  user_id: string
  title: string
  content: string
  variables: Record<string, string>
  created_at: string
  updated_at: string
}

export interface UserPlan {
  id: string
  user_id: string
  plan_type: 'free' | 'pro' | 'enterprise'
  prompts_limit: number
  api_calls_limit: number
  created_at: string
  updated_at: string
}

export interface UsageTracking {
  id: string
  user_id: string
  prompt_id?: string
  action_type: 'prompt_created' | 'prompt_executed' | 'api_call'
  metadata: Record<string, any>
  created_at: string
}
