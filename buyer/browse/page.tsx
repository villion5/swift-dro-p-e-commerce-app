"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

export default function BrowseProducts() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [cart, setCart] = useState<any[]>([])

  // Sample products data
  const [allProducts] = useState([
    {
      id: 1,
      name: "Laptop Stand",
      price: 89.99,
      category: "electronics",
      seller: "Tech Store",
      rating: 4.5,
      image: "/laptop-stand.png",
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: 29.99,
      category: "electronics",
      seller: "Tech Store",
      rating: 4.8,
      image: "/wireless-mouse.png",
    },
    {
      id: 3,
      name: "USB-C Cable",
      price: 19.99,
      category: "electronics",
      seller: "Accessories Plus",
      rating: 4.3,
      image: "/usb-c-cable.jpg",
    },
    {
      id: 4,
      name: "Coffee Maker",
      price: 79.99,
      category: "home",
      seller: "Home Essentials",
      rating: 4.6,
      image: "/modern-coffee-maker.png",
    },
    {
      id: 5,
      name: "Desk Lamp",
      price: 49.99,
      category: "home",
      seller: "Home Essentials",
      rating: 4.4,
      image: "/modern-desk-lamp.png",
    },
    {
      id: 6,
      name: "Cotton T-Shirt",
      price: 24.99,
      category: "fashion",
      seller: "Fashion Hub",
      rating: 4.7,
      image: "/cotton-t-shirt.jpg",
    },
    {
      id: 7,
      name: "Sports Shoes",
      price: 129.99,
      category: "sports",
      seller: "Athletic Wear",
      rating: 4.9,
      image: "/diverse-sports-shoes.png",
    },
    {
      id: 8,
      name: "Water Bottle",
      price: 34.99,
      category: "sports",
      seller: "Athletic Wear",
      rating: 4.5,
      image: "/reusable-water-bottle.png",
    },
  ])

  const categories = ["all", "electronics", "home", "fashion", "sports"]

  // Filter products based on search and category
  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.seller.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleAddToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id)
    if (existingItem) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold cursor-pointer" onClick={() => router.push("/buyer/dashboard")}>
            SwiftDroP
          </h1>
          <div className="flex gap-4 items-center">
            <Button variant="outline" onClick={() => router.push("/buyer/dashboard")}>
              Dashboard
            </Button>
            <Button variant="outline" onClick={() => router.push("/buyer/deposit")}>
              Add Funds
            </Button>
            <Button variant="outline" onClick={() => router.push("/buyer/cart")} className="relative">
              Cart
              {cart.length > 0 && (
                <Badge className="absolute -top-2 -right-2 size-5 flex items-center justify-center p-0">
                  {cart.length}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="mb-6">
            <Input
              placeholder="Search products or sellers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="capitalize whitespace-nowrap"
              >
                {category === "all" ? "All" : category}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found matching your criteria</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold truncate">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{product.seller}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-lg font-bold">₵{product.price.toFixed(2)}</div>
                      <div className="flex items-center gap-1 text-sm">
                        <span>★</span>
                        <span>{product.rating}</span>
                      </div>
                    </div>
                    <Button onClick={() => handleAddToCart(product)} className="w-full" size="sm">
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
