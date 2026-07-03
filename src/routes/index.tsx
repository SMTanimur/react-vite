import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  ArrowRight,
  Github,
  Zap,
  Layers,
  Code,
  Smartphone,
  Cpu,
  Moon,
  Sun,
  Palette,
  Terminal,
  CheckCircle,
  Copy,
  Check,
  ChevronRight,
  Shield,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/components/theme-provider";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const { theme, setTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [activeTab, setActiveTab] = useState<"features" | "routing" | "state">("features");

  const copyCommand = () => {
    navigator.clipboard.writeText("npx create-vite@latest our-app --template react-ts");
    setCopied(true);
    toast.success("Command copied to clipboard!", {
      description: "You're ready to start building.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const incrementClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount + 1 === 10) {
      toast.success("🎉 Secret unlocked!", {
        description: "You clicked the counter 10 times! Keep exploring.",
      });
    } else {
      toast("Interactivity Demo", {
        description: `Button clicked ${clickCount + 1} times!`,
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Background blobs for premium glassmorphism glow */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Floating Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex aspect-square size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Sparkles className="size-5 animate-pulse" />
            </div>
            <div className="grid text-left leading-tight">
              <span className="font-bold text-base tracking-tight">Antigravity</span>
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Boilerplate</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#tech-stack" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Tech Stack</a>
            <a href="#playground" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Sandbox</a>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl border border-border/40"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex rounded-xl gap-2 hover:bg-muted" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="size-4" />
                <span>GitHub</span>
              </a>
            </Button>
            <Button size="sm" className="rounded-xl font-medium shadow-md shadow-primary/10 hover:shadow-primary/20" onClick={copyCommand}>
              Get Boilerplate
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary font-medium mb-6">
            <Sparkles className="size-3.5" />
            <span>React 19 + Tailwind CSS v4 Boilerplate</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-[1.1] bg-linear-to-b from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
            Build beautiful interfaces <br />
            <span className="bg-linear-to-r from-primary via-purple-500 to-blue-600 bg-clip-text text-transparent">
              at lightspeed
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            The ultimate developer starter kit. Premium pre-configured tools, modern design architecture, and seamless routing configured to launch your next project.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Button size="lg" className="h-12 px-6 rounded-xl font-semibold w-full sm:w-auto shadow-lg shadow-primary/25 hover:shadow-primary/30 hover:scale-[1.02] transition-all gap-2" onClick={copyCommand}>
              Get Started <ArrowRight className="size-4" />
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-6 rounded-xl font-semibold w-full sm:w-auto hover:bg-muted/80 gap-2" asChild>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Github className="size-5" /> Star on GitHub
              </a>
            </Button>
          </div>

          {/* Code install block */}
          <div className="max-w-lg mx-auto bg-card border border-border/85 rounded-2xl p-1.5 shadow-xl shadow-foreground/[0.02] flex items-center justify-between pl-4 gap-4">
            <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm text-foreground/80 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
              <span className="text-primary select-none">$</span>
              <span>npx create-vite@latest our-app --template react-ts</span>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="size-10 rounded-xl shrink-0 hover:bg-muted"
              onClick={copyCommand}
            >
              {copied ? <Check className="size-4 text-green-500" /> : <Copy className="size-4" />}
            </Button>
          </div>
        </div>
      </section>

      {/* Tech Stack Grid */}
      <section id="tech-stack" className="py-20 border-t border-border/40 bg-muted/20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Core Architecture</h2>
            <p className="text-muted-foreground">
              Carefully curated developer stack to maximize speed, maintainability, and clean type-safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Tech 1 */}
            <div className="group relative bg-card border border-border/60 hover:border-primary/40 rounded-2xl p-6 shadow-xs hover:shadow-md hover:shadow-primary/5 transition-all duration-300">
              <div className="size-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Cpu className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">React 19</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Take advantage of server actions, updated ref behavior, and native resource loading APIs.
              </p>
            </div>

            {/* Tech 2 */}
            <div className="group relative bg-card border border-border/60 hover:border-primary/40 rounded-2xl p-6 shadow-xs hover:shadow-md hover:shadow-primary/5 transition-all duration-300">
              <div className="size-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Zap className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Vite 7</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Lightning-fast Hot Module Replacement (HMR) paired with the latest compiler updates.
              </p>
            </div>

            {/* Tech 3 */}
            <div className="group relative bg-card border border-border/60 hover:border-primary/40 rounded-2xl p-6 shadow-xs hover:shadow-md hover:shadow-primary/5 transition-all duration-300">
              <div className="size-12 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Palette className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Tailwind CSS v4</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Modern compile-time utility CSS engine supporting container queries, native variables, and cascades.
              </p>
            </div>

            {/* Tech 4 */}
            <div className="group relative bg-card border border-border/60 hover:border-primary/40 rounded-2xl p-6 shadow-xs hover:shadow-md hover:shadow-primary/5 transition-all duration-300">
              <div className="size-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Layers className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">TanStack Router</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                100% type-safe search parameters, path parameters, layout routing, and asynchronous loaders.
              </p>
            </div>

            {/* Tech 5 */}
            <div className="group relative bg-card border border-border/60 hover:border-primary/40 rounded-2xl p-6 shadow-xs hover:shadow-md hover:shadow-primary/5 transition-all duration-300">
              <div className="size-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Code className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Shadcn & Radix</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Unstyled, accessible UI primitives styled with modern variables to offer native dark-mode support.
              </p>
            </div>

            {/* Tech 6 */}
            <div className="group relative bg-card border border-border/60 hover:border-primary/40 rounded-2xl p-6 shadow-xs hover:shadow-md hover:shadow-primary/5 transition-all duration-300">
              <div className="size-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Shield className="size-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">TypeScript Standard</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Rigid compiler configuration ensuring proper safety checks and code clarity from the start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Section */}
      <section id="features" className="py-20 border-t border-border/40">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Boilerplate Features</h2>
            <p className="text-muted-foreground">
              We took care of the setup so you can focus entirely on your logic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Dark/Light demo bento */}
            <div className="md:col-span-2 bg-linear-to-br from-card to-card/50 border border-border/60 rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-primary/10 to-transparent blur-2xl rounded-full" />
              <div>
                <Badge variant="outline" className="mb-4 bg-background">Interactive Demo</Badge>
                <h3 className="text-2xl font-bold mb-3">Instant Theme Adaptive</h3>
                <p className="text-muted-foreground text-sm max-w-md leading-relaxed mb-6">
                  Fully wired theme switcher integrated with Tailwind color variables. Watch components respond beautifully between light and dark setups.
                </p>
              </div>
              <div className="bg-background border border-border/80 rounded-2xl p-6 flex items-center justify-between gap-4 max-w-md shadow-xs">
                <div className="flex gap-3 items-center">
                  <div className={`p-2.5 rounded-xl transition-all ${theme === "dark" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                    {theme === "dark" ? <Moon className="size-5" /> : <Sun className="size-5" />}
                  </div>
                  <div>
                    <div className="text-sm font-semibold capitalize">{theme} Mode</div>
                    <div className="text-xs text-muted-foreground">Theme state active</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="rounded-xl">
                  Switch Mode
                </Button>
              </div>
            </div>

            {/* Speed bento */}
            <div className="bg-linear-to-br from-card to-card/50 border border-border/60 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="size-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                  <Zap className="size-5" />
                </div>
                <h3 className="text-xl font-bold mb-2">Instant Reloads</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Vite-powered environment provides near-zero compile latency and fluid code hot reloading.
                </p>
              </div>
              <div className="pt-6 font-mono text-xs text-muted-foreground border-t border-border/40 mt-6 flex justify-between">
                <span>Vite Build Time</span>
                <span className="text-emerald-500 font-bold">&lt; 250ms</span>
              </div>
            </div>

            {/* Type-Safe Routing bento */}
            <div className="bg-linear-to-br from-card to-card/50 border border-border/60 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="size-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-6">
                  <Code className="size-5" />
                </div>
                <h3 className="text-xl font-bold mb-2">Type-Safe Routing</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  TanStack Router ensures URLs are validated by compiler. No more broken links.
                </p>
              </div>
              <div className="pt-6 font-mono text-xs text-muted-foreground border-t border-border/40 mt-6">
                <span className="text-purple-400">const</span> router = <span className="text-blue-400">createRouter</span>(...)
              </div>
            </div>

            {/* Clean Code Structure */}
            <div className="md:col-span-2 bg-linear-to-br from-card to-card/50 border border-border/60 rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative">
              <div>
                <div className="size-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
                  <Terminal className="size-5" />
                </div>
                <h3 className="text-xl font-bold mb-2">Modular Directory Flow</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  A structured hierarchy splitting routes, UI primitives, hooks, layouts, and pages to keep large codebases clean and easy to navigate.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs text-muted-foreground bg-background/50 border border-border/40 p-4 rounded-xl">
                <div>
                  <div className="text-foreground font-semibold">/src</div>
                  <div className="pl-2">├── components</div>
                  <div className="pl-2">├── hooks</div>
                </div>
                <div>
                  <div className="text-foreground font-semibold">/routes</div>
                  <div className="pl-2">├── __root.tsx</div>
                  <div className="pl-2">└── index.tsx</div>
                </div>
                <div>
                  <div className="text-foreground font-semibold">/lib</div>
                  <div className="pl-2">└── utils.ts</div>
                </div>
                <div>
                  <div className="text-foreground font-semibold">/public</div>
                  <div className="pl-2">└── assets</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Playground / Sandbox */}
      <section id="playground" className="py-20 border-t border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Interactive Component Sandbox</h2>
            <p className="text-muted-foreground">
              Try out some simple React interactive components to experience the responsiveness.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
            {/* Control Panel */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Button
                variant={activeTab === "features" ? "default" : "outline"}
                className="justify-start h-12 rounded-xl text-left font-semibold"
                onClick={() => setActiveTab("features")}
              >
                <Zap className="size-4 mr-2" />
                Interactivity Demo
              </Button>
              <Button
                variant={activeTab === "routing" ? "default" : "outline"}
                className="justify-start h-12 rounded-xl text-left font-semibold"
                onClick={() => setActiveTab("routing")}
              >
                <Code className="size-4 mr-2" />
                Code Preview
              </Button>
              <Button
                variant={activeTab === "state" ? "default" : "outline"}
                className="justify-start h-12 rounded-xl text-left font-semibold"
                onClick={() => setActiveTab("state")}
              >
                <Palette className="size-4 mr-2" />
                Palette Configurator
              </Button>
            </div>

            {/* Sandbox Viewport */}
            <div className="lg:col-span-8 bg-card border border-border/60 rounded-3xl p-6 sm:p-8 min-h-[320px] flex flex-col justify-between shadow-xl shadow-foreground/[0.01]">
              {activeTab === "features" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold mb-2">Live Action State</h4>
                    <p className="text-sm text-muted-foreground">
                      Zustand or basic useState hooks run instantly. Click below to experience simple React state update triggering nice local toasts.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button onClick={incrementClick} className="rounded-xl shadow-sm">
                      Click Counter: {clickCount}
                    </Button>
                    <Button variant="outline" onClick={() => setClickCount(0)} className="rounded-xl">
                      Reset
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <CheckCircle className="size-3.5 text-emerald-500" />
                    <span>State updates propagate locally without full page reloads.</span>
                  </div>
                </div>
              )}

              {activeTab === "routing" && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold mb-1">Simple Clean Setup</h4>
                    <p className="text-sm text-muted-foreground">
                      This boilerplate contains zero boilerplate clutter. Here is how routes are configured in `__root.tsx`:
                    </p>
                  </div>
                  <pre className="p-4 rounded-xl bg-muted font-mono text-xs text-foreground/80 overflow-x-auto border border-border/40">
{`import { Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <main className="app-container">
      <Outlet />
    </main>
  ),
})`}
                  </pre>
                </div>
              )}

              {activeTab === "state" && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold mb-2">Color Configurator</h4>
                    <p className="text-sm text-muted-foreground">
                      Verify how quickly custom themes can be adapted. Select a custom accent style below to copy to clipboard:
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {["Indigo", "Emerald", "Amber", "Rose", "Violet"].map((color) => (
                      <Button
                        key={color}
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          toast.success(`Color system changed!`, {
                            description: `Accent changed to ${color} globally (simulation).`,
                          });
                        }}
                        className="rounded-full px-4 hover:border-primary/50"
                      >
                        <span className={`size-2.5 rounded-full mr-2 bg-${color.toLowerCase()}-500`} style={{
                          backgroundColor:
                            color === "Indigo" ? "#6366f1" :
                            color === "Emerald" ? "#10b981" :
                            color === "Amber" ? "#f59e0b" :
                            color === "Rose" ? "#f43f5e" : "#8b5cf6"
                        }} />
                        {color}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-6 border-t border-border/40 text-xs text-muted-foreground flex justify-between items-center mt-6">
                <span>Status: Fully Configured</span>
                <span className="flex items-center gap-1"><Zap className="size-3 text-amber-500 fill-amber-500" /> React 19 Active</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Start writing code instantly</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Simply clone, install dependencies, and start adding your pages. All configurations are set up to support rapid, clean, and type-safe development.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="rounded-xl shadow-md gap-2" onClick={copyCommand}>
              Copy Script Command <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-10 bg-muted/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <span className="font-bold text-sm tracking-tight">Antigravity Boilerplate</span>
          </div>

          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="size-3 text-red-500 fill-red-500" /> for developers. Open source under MIT.
          </p>

          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="size-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
