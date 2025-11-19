import { Pricing } from "@/components/ui/pricing";
import { NavBar } from "@/components/ui/tubelight-navbar";
import Link from "next/link";
import { Sparkles } from "lucide-react";

const pricingPlans = [
  {
    name: "FREE",
    price: "0",
    yearlyPrice: "0",
    period: "per month",
    features: [
      "10 prompts per month",
      "Basic prompt builder",
      "100 API calls/day",
      "Community support",
      "Basic templates",
    ],
    description: "Perfect for trying out our platform",
    buttonText: "Get Started Free",
    href: "/sign-up",
    isPopular: false,
  },
  {
    name: "PRO",
    price: "19",
    yearlyPrice: "15",
    period: "per month",
    features: [
      "Unlimited prompts",
      "Advanced prompt builder",
      "1,000 API calls/day",
      "Priority support",
      "All templates",
      "AI-powered improvements",
      "Custom styling analysis",
      "Export & sharing",
    ],
    description: "Ideal for professionals and power users",
    buttonText: "Upgrade to Pro",
    href: "/sign-up",
    isPopular: true,
  },
  {
    name: "ENTERPRISE",
    price: "99",
    yearlyPrice: "79",
    period: "per month",
    features: [
      "Everything in Pro",
      "Unlimited API calls",
      "Dedicated support",
      "Custom integrations",
      "Team collaboration",
      "SSO Authentication",
      "Advanced security",
      "SLA agreement",
      "Custom training",
    ],
    description: "For teams and organizations with specific needs",
    buttonText: "Contact Sales",
    href: "/contact",
    isPopular: false,
  },
];

export default function PricingPage() {
  const navItems = [
    { name: 'Usage', url: '/dashboard/usage', icon: 'BarChart3' },
    { name: 'Prompts', url: '/dashboard/prompts', icon: 'FileText' },
    { name: 'Pricing', url: '/pricing', icon: 'DollarSign' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavBar items={navItems} />
      
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Prompt Builder</span>
          </Link>
        </div>
      </header>

      <main>
        <Pricing 
          plans={pricingPlans}
          title="Simple, Transparent Pricing"
          description="Choose the plan that works for you\nAll plans include access to our platform, AI-powered tools, and dedicated support."
        />
      </main>

      <footer className="border-t py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 EthFR Products. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
