"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

export default function BuyerProfile() {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "Jane",
    lastName: "Smith",
    email: "jane@example.com",
    phone: "+233 XX XXX XXXX",
    profilePicture: "/buyer-profile-picture.jpg",
  })

  const [purchaseHistory] = useState([
    {
      id: "ORD-001",
      date: "2024-11-01",
      total: 150.5,
      status: "Delivered",
      items: 3,
      seller: "John's Electronics",
      deliveryType: "region-to-region",
      vipexTrackingId: "12345",
    },
    {
      id: "ORD-002",
      date: "2024-10-28",
      total: 89.99,
      status: "In Transit",
      items: 2,
      seller: "Fashion Hub",
      deliveryType: "in-region",
    },
    {
      id: "ORD-003",
      date: "2024-10-20",
      total: 250.0,
      status: "Delivered",
      items: 5,
      seller: "Home Essentials",
      deliveryType: "region-to-region",
      vipexTrackingId: "67890",
    },
    {
      id: "ORD-004",
      date: "2024-10-15",
      total: 45.5,
      status: "Cancelled",
      items: 1,
      seller: "Sports World",
    },
  ])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSave = () => {
    console.log("Profile updated:", formData)
    setEditing(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800"
      case "In Transit":
        return "bg-blue-100 text-blue-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Quick Navigation */}
        <div className="mb-6 flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => router.push("/buyer/browse")}>
            Shop
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/buyer/cart")}>
            Cart
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/buyer/deposit")}>
            Add Funds
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/buyer/dashboard")}>
            Dashboard
          </Button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push("/buyer/dashboard")}
            className="text-primary font-semibold mb-4 hover:underline"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold mb-2">My Profile</h1>
          <p className="text-muted-foreground">Manage your account information and purchase history</p>
        </div>

        {/* Profile Information Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your account details</CardDescription>
              </div>
              <Button
                variant={editing ? "secondary" : "outline"}
                onClick={() => (editing ? handleSave() : setEditing(true))}
              >
                {editing ? "Save Changes" : "Edit Profile"}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4">Profile Picture</h3>
              <div className="flex items-center gap-6">
                <img
                  src={formData.profilePicture || "/placeholder.svg"}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover border-2 border-primary/20"
                />
                {editing && (
                  <Button variant="outline" onClick={() => console.log("Upload picture")}>
                    Upload Picture
                  </Button>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Basic Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>First Name</Label>
                  <Input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    disabled={!editing}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    disabled={!editing}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div>
                  <Label>Email Address</Label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={!editing}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Phone Number</Label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={!editing}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Purchase History</CardTitle>
            <CardDescription>View all your orders and transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {purchaseHistory.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No purchases yet</p>
                <Button onClick={() => router.push("/buyer/browse")}>Start Shopping</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {purchaseHistory.map((order) => (
                  <div
                    key={order.id}
                    className="border rounded-lg p-4 flex items-center justify-between hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h4 className="font-semibold text-lg">{order.id}</h4>
                        <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                        {order.deliveryType && (
                          <Badge variant="outline" className="text-xs">
                            {order.deliveryType === "region-to-region" ? "VIPEX" : "In-Region"}
                          </Badge>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div>
                          <p className="text-xs uppercase">Date</p>
                          <p className="font-medium text-foreground">{order.date}</p>
                        </div>
                        <div>
                          <p className="text-xs uppercase">Seller</p>
                          <p className="font-medium text-foreground">{order.seller}</p>
                        </div>
                        <div>
                          <p className="text-xs uppercase">Items</p>
                          <p className="font-medium text-foreground">{order.items}</p>
                        </div>
                      </div>
                      {order.vipexTrackingId && (
                        <div className="mt-3 text-xs">
                          <a
                            href={`https://vipex.com/track/${order.vipexTrackingId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            Track with VIPEX →
                          </a>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{order.total} GHC</p>
                      <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
