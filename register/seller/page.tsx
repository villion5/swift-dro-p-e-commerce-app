"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SellerRegister() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    storeName: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    ghanaCard: "",
    mobileNumber: "",
    businessAddress: "",
    gpsLocation: "",
    city: "",
    businessPhone: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!formData.storeName.trim()) {
      setError("Store name is required")
      return
    }
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("First and last name are required")
      return
    }
    if (!formData.email.includes("@")) {
      setError("Please enter a valid email")
      return
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }
    if (!formData.ghanaCard.trim()) {
      setError("Ghana Card number is required")
      return
    }
    if (!formData.mobileNumber.trim()) {
      setError("Mobile Money number is required")
      return
    }
    if (!formData.businessAddress.trim()) {
      setError("Business address is required")
      return
    }
    if (!formData.gpsLocation.trim()) {
      setError("GPS location is required")
      return
    }

    setLoading(true)

    // Simulate registration - replace with actual API call
    setTimeout(() => {
      console.log("Seller registered:", formData)
      router.push("/seller/dashboard")
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button onClick={() => router.back()} className="text-primary font-semibold mb-4 hover:underline">
            ← Back
          </button>
          <h1 className="text-3xl font-bold mb-2">Create Seller Account</h1>
          <p className="text-muted-foreground">Start your business and reach more customers</p>
        </div>

        {/* Form Card */}
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-destructive/10 border border-destructive text-destructive-foreground p-3 rounded-md text-sm">
                {error}
              </div>
            )}

            {/* Store Name */}
            <div>
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                name="storeName"
                placeholder="Your Store Name"
                value={formData.storeName}
                onChange={handleChange}
                className="mt-1"
                required
              />
            </div>

            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="mt-1"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                className="mt-1"
                required
              />
            </div>

            {/* Ghana Card */}
            <div>
              <Label htmlFor="ghanaCard">Ghana Card Number</Label>
              <Input
                id="ghanaCard"
                name="ghanaCard"
                placeholder="GHA-XXXXXXXXX-X"
                value={formData.ghanaCard}
                onChange={handleChange}
                className="mt-1"
                required
              />
            </div>

            {/* Mobile Money Number */}
            <div>
              <Label htmlFor="mobileNumber">Mobile Money Number</Label>
              <Input
                id="mobileNumber"
                name="mobileNumber"
                placeholder="+233 XX XXX XXXX"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="mt-1"
                required
              />
            </div>

            {/* Business Phone */}
            <div>
              <Label htmlFor="businessPhone">Business Phone (Optional)</Label>
              <Input
                id="businessPhone"
                name="businessPhone"
                placeholder="+233 XX XXX XXXX"
                value={formData.businessPhone}
                onChange={handleChange}
                className="mt-1"
              />
            </div>

            {/* Business Address */}
            <div>
              <Label htmlFor="businessAddress">Business Address</Label>
              <Input
                id="businessAddress"
                name="businessAddress"
                placeholder="123 Business Street"
                value={formData.businessAddress}
                onChange={handleChange}
                className="mt-1"
                required
              />
            </div>

            {/* GPS Location */}
            <div>
              <Label htmlFor="gpsLocation">GPS Location</Label>
              <Input
                id="gpsLocation"
                name="gpsLocation"
                placeholder="5.6037, -0.1870"
                value={formData.gpsLocation}
                onChange={handleChange}
                className="mt-1"
                required
              />
            </div>

            {/* City */}
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                placeholder="Accra"
                value={formData.city}
                onChange={handleChange}
                className="mt-1"
              />
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="mt-1"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? "Creating Account..." : "Create Store"}
            </Button>

            {/* Sign In Link */}
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <a href="/login" className="text-primary font-semibold hover:underline">
                Sign in
              </a>
            </p>
          </form>
        </Card>
      </div>
    </main>
  )
}
