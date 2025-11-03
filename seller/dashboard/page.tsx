"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from "@/components/ui/empty"

export default function SellerDashboard() {
  const router = useRouter()
  const [products, setProducts] = useState<any[]>([])
  const [stats] = useState({
    totalProducts: 0,
    activeListings: 0,
    totalOrders: 0,
    revenue: 0,
  })

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Seller Dashboard</h1>
            <p className="text-muted-foreground">Manage your products and orders</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" size="sm" onClick={() => router.push("/seller/deposit")}>
              Wallet
            </Button>
            <Button variant="outline" size="sm" onClick={() => router.push("/seller/browse")}>
              Browse Suppliers
            </Button>
            <Button variant="outline" size="sm" onClick={() => router.push("/seller/profile")}>
              My Profile
            </Button>
            <Button onClick={() => router.push("/seller/dashboard/add-product")}>Add Product</Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">Total Products</div>
            <div className="text-3xl font-bold">{stats.totalProducts}</div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">Active Listings</div>
            <div className="text-3xl font-bold">{stats.activeListings}</div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">Total Orders</div>
            <div className="text-3xl font-bold">{stats.totalOrders}</div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">Revenue</div>
            <div className="text-3xl font-bold">₵{stats.revenue.toFixed(2)}</div>
          </Card>
        </div>

        {/* Products Section */}
        <Card>
          <CardHeader>
            <CardTitle>Your Products</CardTitle>
            <CardDescription>Manage your product inventory</CardDescription>
          </CardHeader>
          <CardContent>
            {products.length === 0 ? (
              <Empty>
                <EmptyMedia variant="icon">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </EmptyMedia>
                <EmptyContent>
                  <EmptyTitle>No products yet</EmptyTitle>
                  <EmptyDescription>Start by adding your first product to your store</EmptyDescription>
                  <Button onClick={() => router.push("/seller/dashboard/add-product")} className="mt-4">
                    Add Your First Product
                  </Button>
                </EmptyContent>
              </Empty>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>₵{product.price.toFixed(2)}</TableCell>
                      <TableCell>{product.stock}</TableCell>
                      <TableCell>
                        <Badge variant={product.status === "active" ? "default" : "secondary"}>{product.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => router.push(`/seller/dashboard/edit-product/${product.id}`)}
                          >
                            Edit
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => deleteProduct(product.id)}>
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )

  function deleteProduct(id: string) {
    setProducts(products.filter((p) => p.id !== id))
  }
}
