import { auth } from '@clerk/nextjs/server'
import { UserButton } from '@clerk/nextjs'
import { redirect } from 'next/navigation'
import { Sparkles, BarChart3, FileText, DollarSign } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { NavBar } from '@/components/ui/tubelight-navbar'

export default async function UsagePage() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/sign-in')
  }

  const navItems = [
    { name: 'Usage', url: '/dashboard/usage', icon: 'BarChart3' },
    { name: 'Prompts', url: '/dashboard/prompts', icon: 'FileText' },
    { name: 'Pricing', url: '/dashboard/plans', icon: 'DollarSign' }
  ]

  return (
    <div className="min-h-screen bg-background">
      <NavBar items={navItems} />
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Prompt Builder</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
              Builder
            </Link>
            <Link href="/dashboard/prompts" className="text-sm text-muted-foreground hover:text-foreground">
              My Prompts
            </Link>
            <Link href="/dashboard/usage" className="text-sm font-medium text-foreground">
              Usage
            </Link>
            <Link href="/dashboard/plans" className="text-sm text-muted-foreground hover:text-foreground">
              Plans
            </Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Usage Statistics</h1>
          <p className="text-muted-foreground">
            Track your prompt usage and API calls
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Prompts Created</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Total prompts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">API Calls Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Out of 100 limit</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Executions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Total executions</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
