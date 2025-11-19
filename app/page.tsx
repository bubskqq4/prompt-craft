'use client'

import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, Zap, Shield, Code2, ArrowRight, BarChart3, FileText, DollarSign } from 'lucide-react'
import Link from 'next/link'
import { HoverBorderGradientDemo } from '@/components/hover-border-gradient-demo'
import { NavBar } from '@/components/ui/tubelight-navbar'
import { DotScreenShader } from '@/components/ui/dot-shader-background'
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid'
import { TestimonialsSection } from '@/components/ui/testimonials-with-marquee'

export default function Home() {
  const { isSignedIn } = useUser()

  const navItems = [
    { name: 'Usage', url: '/dashboard/usage', icon: 'BarChart3' },
    { name: 'Prompts', url: '/dashboard/prompts', icon: 'FileText' },
    { name: 'Pricing', url: '/pricing', icon: 'DollarSign' }
  ]

  const testimonials = [
    {
      author: {
        name: "Sarah Chen",
        handle: "@sarahchen",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
      },
      text: "This prompt builder has revolutionized how I work with AI. The visual interface makes complex prompts so much easier to create and manage."
    },
    {
      author: {
        name: "Marcus Rodriguez",
        handle: "@marcusdev",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      },
      text: "The AI-powered improvements and styling analysis features are game-changers. I've cut my prompt engineering time in half!"
    },
    {
      author: {
        name: "Emily Watson",
        handle: "@emilywatson",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
      },
      text: "Finally, a tool that makes prompt engineering accessible. The node-based system is intuitive and powerful at the same time."
    },
    {
      author: {
        name: "James Park",
        handle: "@jamespark",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
      },
      text: "The Gemini integration works flawlessly. Being able to auto-improve my prompts with AI has been incredibly valuable for my workflow."
    },
    {
      author: {
        name: "Lisa Anderson",
        handle: "@lisaanderson",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
      },
      text: "I love how organized my prompts are now. The visual builder helps me understand the structure and flow of complex AI interactions."
    }
  ]

  return (
    <div className="min-h-screen bg-white relative">
      {/* Full Page Dot Shader Background */}
      <div className="fixed inset-0 z-0">
        <DotScreenShader />
      </div>

      {/* Tubelight Navigation Bar */}
      <NavBar items={navItems} />

      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40 relative">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-black flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-semibold text-gray-900">Prompt Builder</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/pricing" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                Pricing
              </Link>
              {isSignedIn && (
                <>
                  <Link href="/dashboard" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                    Dashboard
                  </Link>
                  <Link href="/dashboard/prompts" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                    My Prompts
                  </Link>
                </>
              )}
            </nav>
            
            <div className="flex items-center gap-3">
              {isSignedIn ? (
                <UserButton afterSignOutUrl="/" />
              ) : (
                <>
                  <SignInButton mode="modal">
                    <Button variant="ghost" className="text-gray-700 hover:text-gray-900">Sign In</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button className="bg-black hover:bg-gray-800 text-white">Get Started</Button>
                  </SignUpButton>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden z-10">
        {/* Content */}
        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-light tracking-tight mix-blend-exclusion text-white whitespace-nowrap pointer-events-none mb-6">
            Build Powerful AI Prompts
          </h1>
          <p className="text-lg md:text-xl font-light text-center text-white mix-blend-exclusion max-w-2xl mx-auto leading-relaxed pointer-events-none mb-12">
            Create, manage, and execute AI prompts with our intuitive visual builder. No coding required.
          </p>

          <div className="flex gap-4 justify-center pointer-events-auto">
            {isSignedIn ? (
              <Link href="/dashboard">
                <Button size="lg" className="bg-white hover:bg-gray-100 text-black px-8 h-12 text-base font-semibold">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <>
                <SignUpButton mode="modal">
                  <Button size="lg" className="bg-white hover:bg-gray-100 text-black px-8 h-12 text-base font-semibold">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </SignUpButton>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-12 text-base backdrop-blur-sm">
                  View Demo
                </Button>
              </>
            )}
          </div>

          {/* Hover Border Gradient Demo */}
          <div className="mt-12 pointer-events-auto">
            <HoverBorderGradientDemo />
          </div>
        </div>
      </section>

      {/* Features Section with Bento Grid */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Everything you need to build amazing prompts
          </h2>
          <BentoGrid className="lg:grid-rows-3">
            <BentoCard
              name="Visual Builder"
              className="lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3"
              background={
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100" />
              }
              Icon={Sparkles}
              description="Create prompts with an intuitive drag-and-drop interface. No coding required."
              href="/dashboard"
              cta="Try it now"
            />
            <BentoCard
              name="Instant Execution"
              className="lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3"
              background={
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-100" />
              }
              Icon={Zap}
              description="Execute prompts instantly with custom variables and see results in real-time."
              href="/dashboard"
              cta="Learn more"
            />
            <BentoCard
              name="Secure & Reliable"
              className="lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4"
              background={
                <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-100" />
              }
              Icon={Shield}
              description="Enterprise-grade security with Clerk authentication and encrypted data storage."
              href="/dashboard"
              cta="Learn more"
            />
            <BentoCard
              name="Usage Tracking"
              className="lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2"
              background={
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-100" />
              }
              Icon={Code2}
              description="Monitor and optimize your prompt performance with detailed analytics."
              href="/dashboard/usage"
              cta="View stats"
            />
            <BentoCard
              name="Team Collaboration"
              className="lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4"
              background={
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-100" />
              }
              Icon={ArrowRight}
              description="Share prompts with your team and collaborate in real-time on complex workflows."
              href="/dashboard/projects"
              cta="Get started"
            />
          </BentoGrid>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection
        title="Trusted by developers worldwide"
        description="Join thousands of developers who are already building amazing AI prompts with our platform"
        testimonials={testimonials}
        className="relative z-10"
      />

      {/* CTA Section */}
      <section className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-2xl mx-auto text-center bg-white/90 backdrop-blur-md rounded-3xl p-12 shadow-xl">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-medium">✨ AI-Powered Workflow Builder</span>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Ready to Build?</h2>
          <p className="text-xl mb-8 text-gray-600">
            Let AI create complete prompt workflows for you, or build manually with our visual editor
          </p>
          {!isSignedIn && (
            <SignUpButton mode="modal">
              <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 h-12 text-base">
                Start Building Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </SignUpButton>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-black flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold text-gray-900">Prompt Builder</span>
            </div>
            <p className="text-sm text-gray-600">
              &copy; 2025 EthFR Products. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
