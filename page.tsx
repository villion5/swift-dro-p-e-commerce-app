"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
  const router = useRouter()

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2 text-balance">SwiftDroP</h1>
          <p className="text-muted-foreground text-lg">Fast, reliable delivery at your fingertips</p>
        </div>

        {/* Main CTA Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Buyer Card */}
          <Card
            className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => router.push("/register/buyer")}
          >
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2">I'm a Buyer</h2>
              <p className="text-muted-foreground mb-6">Browse products and place orders from local sellers</p>
            </div>
            <Button className="w-full" size="lg">
              Get Started
            </Button>
          </Card>

          {/* Seller Card */}
          <Card
            className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => router.push("/register/seller")}
          >
            <div className="mb-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2">I'm a Seller</h2>
              <p className="text-muted-foreground mb-6">Start your business and reach customers in your area</p>
            </div>
            <Button className="w-full" size="lg" variant="secondary">
              Get Started
            </Button>
          </Card>
        </div>

        {/* Quick Links Section */}
        <div className="space-y-4 mb-8">
          <div className="text-center">
            <p className="text-muted-foreground text-sm mb-4">Quick Access (After Login)</p>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => router.push("/buyer/dashboard")} className="w-full">
              Buyer Dashboard
            </Button>
            <Button variant="outline" onClick={() => router.push("/seller/dashboard")} className="w-full">
              Seller Dashboard
            </Button>
            <Button variant="outline" onClick={() => router.push("/buyer/browse")} className="w-full">
              Browse Products
            </Button>
            <Button variant="outline" onClick={() => router.push("/seller/browse")} className="w-full">
              Browse Suppliers
            </Button>
          </div>
        </div>

        {/* Already registered */}
        <div className="text-center">
          <p className="text-muted-foreground">
            Already have an account?{" "}
            <a href="/login" className="text-primary font-semibold hover:underline">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}
