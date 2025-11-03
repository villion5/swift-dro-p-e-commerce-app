"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { PaymentPopup } from "@/components/payment-popup"

export default function SellerProfile() {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [activeTab, setActiveTab] = useState<"profile" | "subscription" | "inventory">("profile")
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [selectedSubscription, setSelectedSubscription] = useState<"regular" | "epic" | "supreme" | null>("regular")

  const [showPaymentPopup, setShowPaymentPopup] = useState(false)
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<any>(null)

  const [formData, setFormData] = useState({
    storeName: "My Store",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    businessPhone: "+233 XX XXX XXXX",
    businessAddress: "123 Business Street",
    gpsLocation: "5.6037, -0.1870",
    city: "Accra",
    profilePicture: "/store-profile-picture.jpg",
  })

  const [inventoryForm, setInventoryForm] = useState({
    productName: "",
    price: "",
    quantity: "",
    description: "",
    image: "/product-placeholder.jpg",
  })

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Sample Product",
      price: 50,
      commissionPrice: 45,
      quantity: 100,
      commission: 5,
      image: "/product-placeholder.jpg",
    },
  ])

  const subscriptionPlans = [
    {
      id: "regular",
      name: "Regular",
      price: "9.99",
      color: "bg-blue-50",
      badge: "text-blue-700 bg-blue-100",
      features: ["Basic listing", "Up to 50 products", "Email support"],
    },
    {
      id: "epic",
      name: "Epic",
      price: "19.99",
      color: "bg-purple-50",
      badge: "text-purple-700 bg-purple-100",
      features: ["Premium listing", "Up to 200 products", "Priority support", "Analytics"],
    },
    {
      id: "supreme",
      name: "Supreme",
      price: "29.99",
      color: "bg-amber-50",
      badge: "text-amber-700 bg-amber-100",
      features: ["Featured store", "Unlimited products", "24/7 support", "Advanced analytics", "Marketing tools"],
    },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleInventoryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInventoryForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSave = () => {
    console.log("Profile updated:", formData)
    setEditing(false)
  }

  const handleAddProduct = () => {
    if (inventoryForm.productName && inventoryForm.price && inventoryForm.quantity) {
      const commission = Number(inventoryForm.price) * 0.1
      const priceAfterCommission = Number(inventoryForm.price) - commission

      const newProduct = {
        id: products.length + 1,
        name: inventoryForm.productName,
        price: Number(inventoryForm.price),
        commissionPrice: Number(priceAfterCommission.toFixed(2)),
        quantity: Number(inventoryForm.quantity),
        commission: Number(commission.toFixed(2)),
        image: inventoryForm.image,
      }

      setProducts([...products, newProduct])
      setInventoryForm({
        productName: "",
        price: "",
        quantity: "",
        description: "",
        image: "/product-placeholder.jpg",
      })
      setShowUploadModal(false)
    }
  }

  const handleSubscriptionChange = (plan: any) => {
    setSelectedPlanForPayment(plan)
    setShowPaymentPopup(true)
  }

  const handlePaymentComplete = (method: string, transactionId: string) => {
    if (selectedPlanForPayment) {
      setSelectedSubscription(selectedPlanForPayment.id)
      console.log(
        `Subscription updated to ${selectedPlanForPayment.name}. Transaction ID: ${transactionId}, Method: ${method}`,
      )
    }
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Quick navigation buttons for seller pages */}
        <div className="mb-6 flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => router.push("/seller/deposit")}>
            Wallet
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/seller/browse")}>
            Browse Suppliers
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/seller/dashboard")}>
            Dashboard
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/seller/dashboard/add-product")}>
            Add Product
          </Button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push("/seller/dashboard")}
            className="text-primary font-semibold mb-4 hover:underline"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold mb-2">Store Profile</h1>
          <p className="text-muted-foreground">Manage your store, subscription, and inventory</p>
        </div>

        <div className="flex gap-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "profile"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab("inventory")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "inventory"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Inventory
          </button>
          <button
            onClick={() => setActiveTab("subscription")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "subscription"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Subscription
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Store Information</CardTitle>
                  <CardDescription>Update your store details</CardDescription>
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
                <h3 className="font-semibold mb-4">Store Picture</h3>
                <div className="flex items-center gap-6">
                  <img
                    src={formData.profilePicture || "/placeholder.svg"}
                    alt="Store"
                    className="w-24 h-24 rounded-full object-cover border-2 border-primary/20"
                  />
                  {editing && (
                    <Button variant="outline" onClick={() => console.log("Upload picture")}>
                      Upload Picture
                    </Button>
                  )}
                </div>
              </div>

              {/* Store Details */}
              <div>
                <h3 className="font-semibold mb-4">Store Details</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Store Name</Label>
                    <Input
                      name="storeName"
                      value={formData.storeName}
                      onChange={handleChange}
                      disabled={!editing}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Owner Information */}
              <div>
                <h3 className="font-semibold mb-4">Owner Information</h3>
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

              {/* Contact Information */}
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
                    <Label>Business Phone</Label>
                    <Input
                      name="businessPhone"
                      value={formData.businessPhone}
                      onChange={handleChange}
                      disabled={!editing}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Business Address */}
              <div>
                <h3 className="font-semibold mb-4">Business Address</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Address</Label>
                    <Input
                      name="businessAddress"
                      value={formData.businessAddress}
                      onChange={handleChange}
                      disabled={!editing}
                      className="mt-1"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>City</Label>
                      <Input
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        disabled={!editing}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>GPS Location</Label>
                      <Input
                        name="gpsLocation"
                        value={formData.gpsLocation}
                        onChange={handleChange}
                        disabled={!editing}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "inventory" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Your Products</h2>
              <Button onClick={() => setShowUploadModal(true)}>Add Product</Button>
            </div>

            {/* Product List */}
            <div className="space-y-4">
              {products.length === 0 ? (
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground mb-4">No products yet</p>
                  <Button onClick={() => setShowUploadModal(true)}>Add Your First Product</Button>
                </Card>
              ) : (
                products.map((product) => (
                  <Card key={product.id} className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-20 h-20 rounded object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{product.name}</h3>
                        <div className="grid grid-cols-3 gap-4 mt-2 text-sm">
                          <div>
                            <p className="text-muted-foreground">Price</p>
                            <p className="font-semibold">{product.price} GHC</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">After Commission (10%)</p>
                            <p className="font-semibold text-green-600">{product.commissionPrice} GHC</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Quantity</p>
                            <p className="font-semibold">{product.quantity} units</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="destructive" size="sm">
                          Delete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>

            {/* Add Product Modal */}
            {showUploadModal && (
              <Card className="p-6 border-2 border-primary/50">
                <h3 className="text-xl font-bold mb-4">Add New Product</h3>
                <div className="space-y-4">
                  <div>
                    <Label>Product Name</Label>
                    <Input
                      name="productName"
                      placeholder="Enter product name"
                      value={inventoryForm.productName}
                      onChange={handleInventoryChange}
                      className="mt-1"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Price (GHC)</Label>
                      <Input
                        name="price"
                        type="number"
                        placeholder="0.00"
                        value={inventoryForm.price}
                        onChange={handleInventoryChange}
                        className="mt-1"
                      />
                      {inventoryForm.price && (
                        <p className="text-sm text-muted-foreground mt-1">
                          After 10% commission: {(Number(inventoryForm.price) * 0.9).toFixed(2)} GHC
                        </p>
                      )}
                    </div>
                    <div>
                      <Label>Quantity</Label>
                      <Input
                        name="quantity"
                        type="number"
                        placeholder="0"
                        value={inventoryForm.quantity}
                        onChange={handleInventoryChange}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Description</Label>
                    <textarea
                      name="description"
                      placeholder="Enter product description"
                      value={inventoryForm.description}
                      onChange={handleInventoryChange}
                      className="w-full p-2 border rounded mt-1 min-h-24"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleAddProduct} className="flex-1">
                      Add Product
                    </Button>
                    <Button variant="outline" onClick={() => setShowUploadModal(false)} className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}

        {activeTab === "subscription" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Subscription Plans</h2>
              <p className="text-muted-foreground mb-6">
                Select a plan to keep your store active. Subscriptions renew monthly.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {subscriptionPlans.map((plan) => (
                <Card
                  key={plan.id}
                  className={`p-6 cursor-pointer transition-all ${
                    selectedSubscription === plan.id ? "border-primary border-2 shadow-lg" : "hover:shadow-md"
                  } ${plan.color}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    {selectedSubscription === plan.id && <Badge className={plan.badge}>Active</Badge>}
                  </div>

                  <div className="mb-6">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">GHC/month</span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="w-full"
                    variant={selectedSubscription === plan.id ? "default" : "outline"}
                    onClick={() => handleSubscriptionChange(plan)}
                  >
                    {selectedSubscription === plan.id ? "Current Plan - Pay Now" : "Subscribe Now"}
                  </Button>
                </Card>
              ))}
            </div>

            {selectedSubscription && (
              <Card className="p-6 bg-green-50 border-green-200">
                <h3 className="font-semibold text-green-900 mb-2">Subscription Active</h3>
                <p className="text-sm text-green-800">
                  Your {subscriptionPlans.find((p) => p.id === selectedSubscription)?.name} subscription is active.
                  Payment is due every month to keep your store online.
                </p>
              </Card>
            )}
          </div>
        )}
      </div>

      <PaymentPopup
        isOpen={showPaymentPopup}
        onClose={() => setShowPaymentPopup(false)}
        amount={selectedPlanForPayment ? Number(selectedPlanForPayment.price) : 0}
        onPaymentComplete={handlePaymentComplete}
      />
    </main>
  )
}
