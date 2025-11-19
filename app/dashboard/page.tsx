import { auth } from '@clerk/nextjs/server'
import { UserButton } from '@clerk/nextjs'
import { redirect } from 'next/navigation'
import { VisualPromptBuilder } from '@/components/visual-prompt-builder'
import { Sparkles } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/sign-in')
  }

  // Redirect to projects page
  redirect('/dashboard/projects')
}
