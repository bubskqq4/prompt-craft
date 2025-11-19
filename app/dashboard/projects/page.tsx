import { auth } from '@clerk/nextjs/server'
import { UserButton } from '@clerk/nextjs'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, Plus, FolderOpen, Calendar, ArrowRight, Workflow, Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { NavBar3D } from '@/components/3d-nav-bar'
import { supabase } from '@/lib/supabase'
import { MotivationalQuote } from '@/components/motivational-quote'

async function getProjects(userId: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching projects:', error)
    return []
  }

  return data || []
}

export default async function ProjectsPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/sign-in')
  }

  const projects = await getProjects(userId)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Prompt Builder</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <NavBar3D isSignedIn={true} />
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      {/* Motivational Quote */}
      <div className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <MotivationalQuote />
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">My Projects</h1>
              <p className="text-gray-600">Create and manage your prompt building projects</p>
            </div>
            <div className="flex gap-3">
              <Link href="/dashboard/ai-builder">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                  <Wand2 className="h-4 w-4 mr-2" />
                  AI Builder
                </Button>
              </Link>
              <Link href="/dashboard/projects/new">
                <Button className="bg-black hover:bg-gray-800 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </Link>
            </div>
          </div>

          {/* Projects Grid */}
          {projects.length === 0 ? (
            <Card className="border-2 border-dashed border-gray-200">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <FolderOpen className="h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects yet</h3>
                <p className="text-gray-600 mb-6 text-center max-w-md">
                  Get started by creating your first prompt building project
                </p>
                <Link href="/dashboard/projects/new">
                  <Button className="bg-black hover:bg-gray-800 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Project
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project: any) => (
                <Link key={project.id} href={`/dashboard/projects/${project.id}`}>
                  <Card className="border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-gray-900">
                        {project.name}
                      </CardTitle>
                      <CardDescription className="text-sm text-gray-600">
                        {project.description || 'No description'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(project.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Workflow className="h-4 w-4" />
                          <span>{project.workflow?.nodes?.length || 0} nodes</span>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
