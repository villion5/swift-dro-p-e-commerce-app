"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from "@/components/ui/empty"

export default function Cart() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<any[]>([])
  const [promoCode, setPromoCode] = useState("")

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingCost = cartItems.length > 0 ? 5.99 : 0
  const tax = subtotal * 0.05 // 5% tax
  const total = subtotal + shippingCost + tax

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id)
    } else {
      setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity } : item)))
    }
  }

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const handleApplyPromo = () => {
    // Simulate promo code validation
    if (promoCode.toUpperCase() === "SAVE10") {
      alert("Promo code applied! 10% discount")
      setPromoCode("")
    } else {
      alert("Invalid promo code")
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold cursor-pointer" onClick={() => router.push("/buyer/dashboard")}>
            SwiftDroP
          </h1>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => router.push("/buyer/browse")}>
              Shop
            </Button>
            <Button variant="outline" size="sm" onClick={() => router.push("/buyer/deposit")}>
              Add Funds
            </Button>
            <Button variant="outline" size="sm" onClick={() => router.push("/buyer/profile")}>
              Profile
            </Button>
            <Button variant="outline" onClick={() => router.back()}>
              ← Back
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <Empty className="py-12">
            <EmptyMedia variant="icon">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </EmptyMedia>
            <EmptyContent>
              <EmptyTitle>Your cart is empty</EmptyTitle>
              <EmptyDescription>Start shopping to add items to your cart</EmptyDescription>
              <Button onClick={() => router.push("/buyer/browse")} className="mt-4">
                Continue Shopping
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg bg-muted"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.seller}</p>
                        <p className="text-sm font-medium mt-2">₵{item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon-sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleUpdateQuantity(item.id, Number.parseInt(e.target.value))}
                          className="w-12 text-center h-8"
                          min="1"
                        />
                        <Button
                          variant="outline"
                          size="icon-sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                      <Button variant="destructive" size="sm" onClick={() => handleRemoveItem(item.id)}>
                        Remove
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Order Total</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Promo Code */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Promo Code</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                      />
                      <Button variant="outline" onClick={handleApplyPromo} size="sm">
                        Apply
                      </Button>
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-2 pt-4 border-t">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span>₵{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping:</span>
                      <span>₵{shippingCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax (5%):</span>
                      <span>₵{tax.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="pt-4 border-t">
                    <div className="flex justify-between font-bold text-lg mb-4">
                      <span>Total:</span>
                      <span>₵{total.toFixed(2)}</span>
                    </div>
                    <Button onClick={() => router.push("/buyer/checkout")} className="w-full" size="lg">
                      Proceed to Checkout
                    </Button>
                  </div>

                  {/* Continue Shopping */}
                  <Button variant="outline" onClick={() => router.push("/buyer/browse")} className="w-full">
                    Continue Shopping
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
