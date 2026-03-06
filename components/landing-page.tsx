"use client"

import { Baby, Heart, Sparkles, Users, Zap, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b-2 border-foreground bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Baby className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-mono text-foreground">
              BabyBlend
            </span>
          </div>
          <Button
            onClick={onGetStarted}
            className="bg-primary text-primary-foreground border-2 border-foreground font-bold hover:bg-primary/90"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border-2 border-primary rounded-full px-4 py-2 mb-8">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">AI-Powered Baby Prediction</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 font-mono leading-tight text-balance">
            See What Your Future Baby Could Look Like
          </h1>

          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Upload photos of both parents and our advanced AI will analyze facial features to generate a realistic preview of your future child.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="h-14 px-8 bg-primary text-primary-foreground border-2 border-foreground font-bold text-lg hover:bg-primary/90"
            >
              <Heart className="mr-2 h-5 w-5" />
              Start Blending
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-8 border-2 border-foreground font-bold text-lg"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card border-y-2 border-foreground">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12 font-mono">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Upload Photos"
              description="Simply upload clear, front-facing photos of both parents for the best results."
              step={1}
            />
            <FeatureCard
              icon={<Zap className="h-8 w-8" />}
              title="AI Analysis"
              description="Our advanced AI analyzes facial features, genetics patterns, and blends them together."
              step={2}
            />
            <FeatureCard
              icon={<Baby className="h-8 w-8" />}
              title="See Your Baby"
              description="Get a realistic preview of what your future child might look like!"
              step={3}
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="border-2 border-foreground rounded-lg bg-card p-8 md:p-12 text-center">
            <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4 font-mono">
              Your Privacy Matters
            </h3>
            <p className="text-muted-foreground max-w-xl mx-auto">
              All uploaded photos are processed securely and deleted immediately after generating your preview. We never store or share your images.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/10 border-t-2 border-foreground">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6 font-mono">
            Ready to Meet Your Future Child?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of excited parents who have already discovered what their little ones might look like.
          </p>
          <Button
            onClick={onGetStarted}
            size="lg"
            className="h-14 px-10 bg-primary text-primary-foreground border-2 border-foreground font-bold text-lg hover:bg-primary/90"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Try BabyBlend Free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t-2 border-foreground bg-card">
        <div className="container mx-auto max-w-4xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Baby className="h-6 w-6 text-primary" />
            <span className="font-bold font-mono text-foreground">BabyBlend</span>
          </div>
          <p className="text-sm text-muted-foreground">
            For entertainment purposes only. Results are AI-generated predictions.
          </p>
        </div>
      </footer>
    </div>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  step: number
}

function FeatureCard({ icon, title, description, step }: FeatureCardProps) {
  return (
    <div className="border-2 border-foreground rounded-lg p-6 bg-background text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary text-primary mb-4">
        {icon}
      </div>
      <div className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-3">
        Step {step}
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2 font-mono">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
