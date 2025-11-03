"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

export default function SellerBrowseProducts() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Sample supplier products/inventory for sellers to source from
  const [allProducts] = useState([
    {
      id: 1,
      name: "Laptop Stand",
      price: 35.99,
      category: "electronics",
      supplier: "Tech Wholesale Co",
      rating: 4.5,
      image: "/laptop-stand.png",
      minOrder: 5,
      stock: 150,
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: 12.99,
      category: "electronics",
      supplier: "Tech Wholesale Co",
      rating: 4.8,
      image: "/wireless-mouse.png",
      minOrder: 10,
      stock: 300,
    },
    {
      id: 3,
      name: "USB-C Cable",
      price: 7.99,
      category: "electronics",
      supplier: "Accessories Plus Wholesale",
      rating: 4.3,
      image: "/usb-c-cable.jpg",
      minOrder: 20,
      stock: 500,
    },
    {
      id: 4,
      name: "Coffee Maker",
      price: 32.99,
      category: "home",
      supplier: "Home Essentials Wholesale",
      rating: 4.6,
      image: "/modern-coffee-maker.png",
      minOrder: 3,
      stock: 80,
    },
    {
      id: 5,
      name: "Desk Lamp",
      price: 19.99,
      category: "home",
      supplier: "Home Essentials Wholesale",
      rating: 4.4,
      image: "/modern-desk-lamp.png",
      minOrder: 5,
      stock: 120,
    },
    {
      id: 6,
      name: "Cotton T-Shirt",
      price: 8.99,
      category: "fashion",
      supplier: "Fashion Hub Wholesale",
      rating: 4.7,
      image: "/cotton-t-shirt.jpg",
      minOrder: 15,
      stock: 400,
    },
    {
      id: 7,
      name: "Sports Shoes",
      price: 52.99,
      category: "sports",
      supplier: "Athletic Wear Wholesale",
      rating: 4.9,
      image: "/diverse-sports-shoes.png",
      minOrder: 2,
      stock: 60,
    },
    {
      id: 8,
      name: "Water Bottle",
      price: 14.99,
      category: "sports",
      supplier: "Athletic Wear Wholesale",
      rating: 4.5,
      image: "/reusable-water-bottle.png",
      minOrder: 12,
      stock: 250,
    },
  ])

  const categories = ["all", "electronics", "home", "fashion", "sports"]

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleOrderProducts = (product: any) => {
    router.push(`/seller/dashboard/add-product?sourcedFrom=${product.supplier}`)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold cursor-pointer" onClick={() => router.push("/seller/dashboard")}>
            SwiftDroP
          </h1>
          <div className="flex gap-4 items-center">
            <Button variant="outline" onClick={() => router.push("/seller/deposit")}>
              Wallet
            </Button>
            <Button variant="outline" onClick={() => router.push("/seller/dashboard")}>
              Dashboard
            </Button>
            <Button variant="outline" onClick={() => router.push("/seller/profile")}>
              My Profile
            </Button>
            <Button onClick={() => router.push("/seller/dashboard/add-product")}>Add Product</Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4">Browse Supplier Products</h2>
          <p className="text-muted-foreground mb-6">
            Source products from our wholesale suppliers to resell in your store
          </p>

          {/* Search Bar */}
          <div className="mb-6">
            <Input
              placeholder="Search products or suppliers..."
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
                    <p className="text-sm text-muted-foreground mb-1">{product.supplier}</p>
                    <p className="text-xs text-muted-foreground mb-2">Min order: {product.minOrder} units</p>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Wholesale</p>
                        <p className="text-lg font-bold">₵{product.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <span>★</span>
                        <span>{product.rating}</span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <Badge variant="outline" className="text-xs">
                        {product.stock} in stock
                      </Badge>
                    </div>

                    <Button onClick={() => handleOrderProducts(product)} className="w-full" size="sm">
                      Add to Store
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
