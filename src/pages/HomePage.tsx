import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Users, Workflow, Sparkles, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background relative overflow-hidden">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none select-none absolute inset-0 z-0">
        <div className="blob blob-one" />
        <div className="blob blob-two" />
        <div className="blob blob-three" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.08),transparent_40%),radial-gradient(circle_at_80%_70%,hsl(var(--accent)/0.08),transparent_45%)]" />
      </div>

      {/* Navigation */}
      <header className="px-6 lg:px-8 h-16 flex items-center justify-between border-b border-border/50 glass z-10 relative">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight text-foreground">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
            F
          </div>
          FlowSync AI
        </div>
        <nav className="hidden sm:flex gap-6">
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" to="#">
            Features
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" to="#">
            Docs
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" to="#">
            About
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild size="sm">
            <Link to="/login">Sign In</Link>
          </Button>
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
            <Link to="/register">Get Started</Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 z-10 relative px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <section className="lg:col-span-7 text-center lg:text-left space-y-7 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 glow-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Build Faster With Team AI</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground leading-[1.05]">
              One workspace for
              <span className="block gradient-text">chat, tasks, workflow, and delivery</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl lg:mx-0 mx-auto leading-relaxed">
              FlowSync AI keeps your team in sync from planning to launch. Assign work instantly,
              auto-detect tasks from conversations, and keep every milestone visible.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 pt-1">
              <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-xl shadow-primary/20 hover:opacity-95 group">
                <Link to="/register" className="flex items-center gap-2">
                  Create Workspace
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-primary/40 hover:bg-primary/10">
                <Link to="/login">Join Existing Team</Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <div className="glass rounded-xl px-4 py-3 text-left">
                <p className="text-2xl font-bold text-foreground">12k+</p>
                <p className="text-xs text-muted-foreground">Tasks coordinated</p>
              </div>
              <div className="glass rounded-xl px-4 py-3 text-left">
                <p className="text-2xl font-bold text-foreground">94%</p>
                <p className="text-xs text-muted-foreground">On-time delivery</p>
              </div>
              <div className="glass rounded-xl px-4 py-3 text-left">
                <p className="text-2xl font-bold text-foreground">3.4x</p>
                <p className="text-xs text-muted-foreground">Faster planning</p>
              </div>
            </div>
          </section>

          <section className="lg:col-span-5">
            <div className="glass-strong rounded-3xl p-5 sm:p-6 border-primary/25 relative overflow-hidden animate-fade-in glow">
              <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-primary/20 blur-3xl" />
              <div className="absolute -bottom-16 -left-10 w-40 h-40 rounded-full bg-accent/20 blur-3xl" />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Workspace</p>
                    <h3 className="text-lg font-semibold text-foreground">Product Launch Team</h3>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success border border-success/30">Live</span>
                </div>

                <div className="space-y-3">
                  <div className="glass rounded-xl p-3 border-primary/20">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Finalize onboarding flow</p>
                      <span className="text-xs text-warning">Today</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">AI assigned to Design + Frontend</p>
                  </div>

                  <div className="glass rounded-xl p-3 border-primary/20">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Deploy API to staging</p>
                      <span className="text-xs text-primary">In Progress</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Dependency: Auth service tests</p>
                  </div>
                </div>

                <div className="pt-1 space-y-2">
                  <p className="text-xs text-muted-foreground">Why teams choose FlowSync</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-foreground"><CheckCircle2 className="w-4 h-4 text-success" /> Auto task extraction from chats</div>
                    <div className="flex items-center gap-2 text-sm text-foreground"><CheckCircle2 className="w-4 h-4 text-success" /> Team workspace code invites</div>
                    <div className="flex items-center gap-2 text-sm text-foreground"><CheckCircle2 className="w-4 h-4 text-success" /> Timeline + ownership clarity</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Feature band */}
        <section className="max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          <article className="glass rounded-2xl p-5 hover-lift">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-3"><Users className="w-5 h-5 text-primary" /></div>
            <h3 className="font-semibold text-foreground">Real-time Collaboration</h3>
            <p className="text-sm text-muted-foreground mt-1">Stay aligned across engineering, product, and operations.</p>
          </article>
          <article className="glass rounded-2xl p-5 hover-lift">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-3"><Workflow className="w-5 h-5 text-primary" /></div>
            <h3 className="font-semibold text-foreground">Workflow Automation</h3>
            <p className="text-sm text-muted-foreground mt-1">Reduce handoffs with clear dependencies and statuses.</p>
          </article>
          <article className="glass rounded-2xl p-5 hover-lift">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-3"><Zap className="w-5 h-5 text-primary" /></div>
            <h3 className="font-semibold text-foreground">AI Task Suggestions</h3>
            <p className="text-sm text-muted-foreground mt-1">Turn natural conversations into trackable execution steps.</p>
          </article>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 w-full border-t border-border/50 px-4 sm:px-6 lg:px-8 mt-auto z-10 relative">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2026 FlowSync AI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy</Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms</Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
