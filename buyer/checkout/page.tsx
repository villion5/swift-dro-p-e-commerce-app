"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PaymentPopup } from "@/components/payment-popup"

export default function Checkout() {
  const router = useRouter()
  const [step, setStep] = useState("delivery")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [orderConfirmation, setOrderConfirmation] = useState<any>(null)
  const [showPaymentPopup, setShowPaymentPopup] = useState(false)
  const [transactionDetails, setTransactionDetails] = useState<any>(null)

  const [deliveryData, setDeliveryData] = useState({
    type: "region-to-region", // "region-to-region" or "in-region"
    inRegionRegion: "", // For in-region deliveries
  })

  const [shippingData, setShippingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  })

  const [paymentData, setPaymentData] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })

  const mockCart = [
    { id: 1, name: "Laptop Stand", price: 89.99, quantity: 1 },
    { id: 2, name: "Wireless Mouse", price: 29.99, quantity: 1 },
  ]

  const subtotal = mockCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingCost = deliveryData.type === "in-region" ? 2.99 : 5.99
  const tax = subtotal * 0.05
  const totalAmount = subtotal + shippingCost + tax

  const handleDeliveryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDeliveryData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleDeliverySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (deliveryData.type === "in-region" && !deliveryData.inRegionRegion) {
      setError("Please select your delivery region")
      return
    }

    setStep("shipping")
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (Object.values(shippingData).some((val) => !val)) {
      setError("Please fill in all shipping details")
      return
    }

    setStep("payment")
  }

  const handlePaymentPopupComplete = (method: string, transactionId: string) => {
    console.log("[v0] Payment completed:", { method, transactionId, amount: totalAmount })
    setTransactionDetails({ method, transactionId })
    processOrderWithPayment(method, transactionId)
  }

  const processOrderWithPayment = async (paymentMethod: string, transactionId: string) => {
    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: mockCart,
          shippingAddress: shippingData,
          deliveryData,
          paymentData: {
            method: paymentMethod,
            transactionId: transactionId,
          },
          totalAmount,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || "Payment processing failed")
        setLoading(false)
        return
      }

      setOrderConfirmation(result.order)
      setStep("confirmation")
    } catch (err) {
      setError("An error occurred while processing your payment")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (step === "confirmation" && orderConfirmation) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <h1 className="text-2xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-6">
              Your order has been placed successfully and payment was processed.
            </p>

            <div className="bg-muted p-4 rounded-lg mb-6 space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="font-mono font-bold text-lg">{orderConfirmation.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="font-bold text-lg">₵{orderConfirmation.totalAmount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Delivery Type</p>
                <p className="font-medium">
                  {orderConfirmation.deliveryType === "region-to-region" ? "Region-to-Region (VIPEX)" : "In-Region"}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="font-medium">{new Date(orderConfirmation.estimatedDelivery).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Transaction ID</p>
                <p className="font-mono text-xs">{orderConfirmation.paymentTransactionId}</p>
              </div>
              {orderConfirmation.deliveryType === "region-to-region" && orderConfirmation.vipexTrackingId && (
                <div>
                  <p className="text-sm text-muted-foreground">VIPEX Tracking ID</p>
                  <p className="font-mono text-xs">{orderConfirmation.vipexTrackingId}</p>
                  <a
                    href={`https://vipex.com/track/${orderConfirmation.vipexTrackingId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm mt-1 inline-block hover:underline"
                  >
                    Track with VIPEX
                  </a>
                </div>
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              A confirmation email has been sent to {shippingData.email}
            </p>

            <Button onClick={() => router.push("/buyer/dashboard")} className="w-full mb-2">
              Back to Dashboard
            </Button>
            <Button variant="outline" onClick={() => router.push("/buyer/browse")} className="w-full">
              Continue Shopping
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold cursor-pointer" onClick={() => router.push("/buyer/dashboard")}>
            SwiftDroP
          </h1>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          <div
            className={`flex-1 text-center pb-4 border-b-2 font-medium text-sm ${step === "delivery" ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
          >
            Step 1: Delivery
          </div>
          <div
            className={`flex-1 text-center pb-4 border-b-2 font-medium text-sm ${step === "shipping" ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
          >
            Step 2: Shipping
          </div>
          <div
            className={`flex-1 text-center pb-4 border-b-2 font-medium text-sm ${step === "payment" ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
          >
            Step 3: Payment
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-destructive/10 border border-destructive text-destructive-foreground p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Delivery Selection Form */}
        {step === "delivery" && (
          <Card>
            <CardHeader>
              <CardTitle>Select Delivery Type</CardTitle>
              <CardDescription>Choose how you'd like your items delivered</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleDeliverySubmit} className="space-y-6">
                <div className="space-y-4">
                  {/* Region-to-Region Option */}
                  <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
                    <input
                      type="radio"
                      name="type"
                      value="region-to-region"
                      checked={deliveryData.type === "region-to-region"}
                      onChange={handleDeliveryChange}
                      className="mt-1"
                    />
                    <div className="ml-4 flex-1">
                      <h3 className="font-semibold">Region-to-Region Delivery</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Fast delivery across regions with VIPEX logistics partner
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm font-medium">Cost: ₵{(5.99).toFixed(2)}</span>
                        <span className="text-xs text-muted-foreground">Estimated 3-5 days</span>
                      </div>
                    </div>
                  </label>

                  {/* In-Region Option */}
                  <label className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
                    <input
                      type="radio"
                      name="type"
                      value="in-region"
                      checked={deliveryData.type === "in-region"}
                      onChange={handleDeliveryChange}
                      className="mt-1"
                    />
                    <div className="ml-4 flex-1">
                      <h3 className="font-semibold">In-Region Delivery</h3>
                      <p className="text-sm text-muted-foreground mt-1">Local delivery within the same region</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm font-medium">Cost: ₵{(2.99).toFixed(2)}</span>
                        <span className="text-xs text-muted-foreground">Estimated 1-2 days</span>
                      </div>
                    </div>
                  </label>
                </div>

                {/* In-Region Region Selection */}
                {deliveryData.type === "in-region" && (
                  <div>
                    <Label htmlFor="inRegionRegion">Select Your Region</Label>
                    <select
                      id="inRegionRegion"
                      name="inRegionRegion"
                      value={deliveryData.inRegionRegion}
                      onChange={handleDeliveryChange}
                      className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background"
                    >
                      <option value="">Choose a region...</option>
                      <option value="Accra">Accra</option>
                      <option value="Kumasi">Kumasi</option>
                      <option value="Sekondi-Takoradi">Sekondi-Takoradi</option>
                      <option value="Tamale">Tamale</option>
                      <option value="Cape Coast">Cape Coast</option>
                      <option value="Tema">Tema</option>
                    </select>
                  </div>
                )}

                <div className="flex gap-4 pt-4 border-t">
                  <Button variant="outline" onClick={() => router.back()}>
                    Back
                  </Button>
                  <Button type="submit" className="flex-1">
                    Continue to Shipping
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Shipping Form */}
        {step === "shipping" && (
          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
              <CardDescription>Enter your delivery address</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleShippingSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={shippingData.firstName}
                      onChange={handleShippingChange}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={shippingData.lastName}
                      onChange={handleShippingChange}
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={shippingData.email}
                      onChange={handleShippingChange}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={shippingData.phone}
                      onChange={handleShippingChange}
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Street Address</Label>
                  <Input
                    id="address"
                    name="address"
                    value={shippingData.address}
                    onChange={handleShippingChange}
                    className="mt-1"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      value={shippingData.city}
                      onChange={handleShippingChange}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input
                      id="postalCode"
                      name="postalCode"
                      value={shippingData.postalCode}
                      onChange={handleShippingChange}
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t">
                  <Button variant="outline" onClick={() => setStep("delivery")}>
                    Back
                  </Button>
                  <Button type="submit" className="flex-1">
                    Continue to Payment
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Payment Form */}
        {step === "payment" && (
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Choose your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Order Summary */}
              <div className="bg-muted p-4 rounded-lg space-y-2 text-sm mb-6">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₵{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    {deliveryData.type === "in-region" ? "In-Region Delivery:" : "Region-to-Region Delivery:"}
                  </span>
                  <span>₵{shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (5%):</span>
                  <span>₵{tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total:</span>
                  <span>₵{totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive-foreground p-4 rounded-lg mb-6">
                  {error}
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t">
                <Button variant="outline" onClick={() => setStep("shipping")} disabled={loading}>
                  Back
                </Button>
                <Button onClick={() => setShowPaymentPopup(true)} className="flex-1" disabled={loading}>
                  {loading ? "Processing Payment..." : `Proceed to Payment`}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Payment Popup */}
      <PaymentPopup
        isOpen={showPaymentPopup}
        onClose={() => setShowPaymentPopup(false)}
        amount={totalAmount}
        onPaymentComplete={handlePaymentPopupComplete}
      />
    </main>
  )
}
