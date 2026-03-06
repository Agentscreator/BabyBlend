"use client"

import { useState } from "react"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { LoginForm } from "@/components/login-form"
import { ImageUploader } from "@/components/image-uploader"
import { Header } from "@/components/header"
import { LandingPage } from "@/components/landing-page"
import { Baby } from "lucide-react"

function AppContent() {
  const { user } = useAuth()
  const [showAuth, setShowAuth] = useState(false)

  // Show landing page if not authenticated and not showing auth form
  if (!user && !showAuth) {
    return <LandingPage onGetStarted={() => setShowAuth(true)} />
  }

  // Show auth form
  if (!user && showAuth) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b-2 border-foreground bg-card">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <button 
              onClick={() => setShowAuth(false)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Baby className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-mono text-foreground">
                BabyBlend
              </span>
            </button>
          </div>
        </header>

        <main className="container mx-auto px-4 py-16">
          <LoginForm onSuccess={() => {}} />
        </main>
      </div>
    )
  }

  // Show main app (authenticated)
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <ImageUploader />
      </main>
    </div>
  )
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
