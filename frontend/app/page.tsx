import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Rocket,
  Code2,
  Zap,
  Users2,
  Bot,
  Layout,
  Github,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">HackathonKit<span className="text-indigo-500">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#templates" className="hover:text-white transition-colors">Templates</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth">
              <Button variant="ghost" className="text-neutral-400 hover:text-white">Login</Button>
            </Link>
            <Link href="/auth">
              <Button className="bg-indigo-600 hover:bg-indigo-700">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-indigo-600/20 blur-[120px] -z-10 rounded-full opacity-30" />
        <div className="max-w-5xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 border-indigo-500/30 bg-indigo-500/10 text-indigo-400 py-1 px-4 rounded-full">
            Trusted by 500+ Hackathon Winners
          </Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">
            Stop Building Boilerplate.<br />Start Building MVPs.
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            HackathonKit AI turns your project idea into a production-ready repository in minutes.
            Auth, Database, and Real-time features included out of the box.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth" className="w-full sm:w-auto">
              <Button size="lg" className="h-14 px-8 text-lg bg-indigo-600 hover:bg-indigo-700 w-full">
                Generate My Project <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/10 hover:bg-white/5 w-full sm:w-auto text-white">
              <Github className="mr-2 w-5 h-5" /> View on GitHub
            </Button>
          </div>

          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-10" />
            <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-6 backdrop-blur-sm shadow-2xl">
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
              </div>
              <div className="h-64 flex flex-col items-center justify-center text-neutral-400 font-mono text-sm">
                <div className="flex items-center gap-2 mb-2 animate-pulse">
                  <Bot className="w-4 h-4 text-indigo-500" />
                  <span>AI is thinking...</span>
                </div>
                <p className="max-w-md italic overflow-hidden whitespace-nowrap border-r-2 border-indigo-500 pr-2 animate-typing">
                  {">"} I want a real-time collaborative code editor like Replit
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need to win</h2>
            <p className="text-neutral-400">We handle the plumbing, you focus on the innovation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "AI Generation", icon: Bot, desc: "Describe your idea, get a full repository with components, logic and styles." },
              { title: "Supabase Integration", icon: Zap, desc: "Pre-configured PostgreSQL database, Auth, and Storage for your project." },
              { title: "Real-time Ready", icon: Users2, desc: "Built-in WebSocket support for live collaboration, cursors and presence." },
              { title: "Clean Architecture", icon: Code2, desc: "Production-ready folder structure using FastAPI and Next.js." },
              { title: "Deploy Ready", icon: Rocket, desc: "One-click deployment to Vercel and Railway with CI/CD pre-set." },
              { title: "UI Components", icon: Layout, desc: "Beautiful Tailwind CSS and ShadCN UI components generated automatically." }
            ].map((f, i) => (
              <Card key={i} className="bg-neutral-900/50 border-white/5 hover:border-indigo-500/20 transition-all group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                    <f.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <CardTitle>{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-neutral-400 text-base">{f.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-neutral-400">Choose the plan that fits your hackathon journey.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free */}
            <Card className="bg-neutral-900/50 border-white/5">
              <CardHeader>
                <CardTitle className="text-2xl">Free</CardTitle>
                <CardDescription>Perfect for experimenting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-4xl font-bold">₹0<span className="text-lg text-neutral-500 font-normal">/mo</span></div>
                <ul className="space-y-3">
                  {['1 project/month', 'Basic templates', 'Public repos', 'Community support'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> {item}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-white/5 hover:bg-white/10 text-white border-white/10">Get Started</Button>
              </CardContent>
            </Card>

            {/* Hackathon Pass */}
            <Card className="bg-neutral-900 border-indigo-500/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-indigo-500 text-[10px] font-bold uppercase tracking-wider text-white">Popular</div>
              <CardHeader>
                <CardTitle className="text-2xl">Hackathon Pass</CardTitle>
                <CardDescription>For the weekend warriors</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-4xl font-bold">₹800<span className="text-lg text-neutral-500 font-normal">/72h</span></div>
                <ul className="space-y-3">
                  {['Unlimited projects', 'Team mode enabled', 'Faster generation', 'Priority AI access'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> {item}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">Buy Pass</Button>
              </CardContent>
            </Card>

            {/* Pro */}
            <Card className="bg-neutral-900/50 border-white/5">
              <CardHeader>
                <CardTitle className="text-2xl">Pro</CardTitle>
                <CardDescription>For serial builders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-4xl font-bold">₹699<span className="text-lg text-neutral-500 font-normal">/mo</span></div>
                <ul className="space-y-3">
                  {['Everything in Pass', 'Advanced templates', 'Private repos', 'Priority support'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> {item}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-white/5 hover:bg-white/10 text-white border-white/10">Subscribe</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-4 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Rocket className="w-6 h-6 text-indigo-500" />
            <span className="font-bold text-lg">HackathonKit AI</span>
          </div>
          <p className="text-neutral-500 text-sm">© 2026 HackathonKit AI. Built with ❤️ for students.</p>
          <div className="flex gap-6">
            <Github className="w-5 h-5 text-neutral-500 hover:text-white cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}
