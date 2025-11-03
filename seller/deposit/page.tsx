"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface DepositTransaction {
  id: string
  date: string
  amount: number
  type: "deposit" | "withdrawal"
  method: string
  status: "Completed" | "Pending" | "Failed"
}

export default function SellerDepositPage() {
  const router = useRouter()
  const [balance, setBalance] = useState(1250.5)
  const [depositAmount, setDepositAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [selectedDepositMethod, setSelectedDepositMethod] = useState<string | null>(null)
  const [selectedWithdrawMethod, setSelectedWithdrawMethod] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [activeTab, setActiveTab] = useState<"deposit" | "withdraw">("deposit")

  const [transactions] = useState<DepositTransaction[]>([
    {
      id: "DEP-001",
      date: "2024-11-01",
      amount: 500,
      type: "deposit",
      method: "Mobile Money (MTN)",
      status: "Completed",
    },
    {
      id: "WITH-001",
      date: "2024-10-28",
      amount: 250.5,
      type: "withdrawal",
      method: "Bank Transfer",
      status: "Completed",
    },
    {
      id: "DEP-002",
      date: "2024-10-20",
      amount: 1000,
      type: "deposit",
      method: "Mobile Money (Vodafone)",
      status: "Completed",
    },
  ])

  const depositMethods = [
    { id: "mtn", name: "Mobile Money (MTN)", icon: "📱", description: "Instant deposit via MTN" },
    { id: "vodafone", name: "Mobile Money (Vodafone)", icon: "📱", description: "Instant deposit via Vodafone" },
    { id: "airtel", name: "Mobile Money (Airtel)", icon: "📱", description: "Instant deposit via Airtel" },
    { id: "bank", name: "Bank Transfer", icon: "🏦", description: "Transfer from your bank account" },
    { id: "card", name: "Debit/Credit Card", icon: "💳", description: "Secure card payment" },
  ]

  const withdrawMethods = [
    { id: "mtn", name: "Mobile Money (MTN)", icon: "📱", description: "Withdraw to MTN wallet" },
    { id: "vodafone", name: "Mobile Money (Vodafone)", icon: "📱", description: "Withdraw to Vodafone wallet" },
    { id: "airtel", name: "Mobile Money (Airtel)", icon: "📱", description: "Withdraw to Airtel wallet" },
    { id: "bank", name: "Bank Transfer", icon: "🏦", description: "Transfer to your bank account" },
  ]

  const handleDeposit = async () => {
    setError("")
    setSuccess("")

    if (!depositAmount || Number.parseFloat(depositAmount) <= 0) {
      setError("Please enter a valid deposit amount")
      return
    }

    if (!selectedDepositMethod) {
      setError("Please select a deposit method")
      return
    }

    setLoading(true)

    // Simulate deposit processing
    setTimeout(() => {
      const method = depositMethods.find((m) => m.id === selectedDepositMethod)
      setBalance(balance + Number.parseFloat(depositAmount))
      setSuccess(
        `Successfully deposited ₵${Number.parseFloat(depositAmount).toFixed(2)} via ${method?.name}. Your new balance is ₵${(balance + Number.parseFloat(depositAmount)).toFixed(2)}`,
      )
      setDepositAmount("")
      setSelectedDepositMethod(null)
      setLoading(false)
    }, 1500)
  }

  const handleWithdraw = async () => {
    setError("")
    setSuccess("")

    if (!withdrawAmount || Number.parseFloat(withdrawAmount) <= 0) {
      setError("Please enter a valid withdrawal amount")
      return
    }

    if (Number.parseFloat(withdrawAmount) > balance) {
      setError("Insufficient balance for this withdrawal")
      return
    }

    if (!selectedWithdrawMethod) {
      setError("Please select a withdrawal method")
      return
    }

    setLoading(true)

    // Simulate withdrawal processing
    setTimeout(() => {
      const method = withdrawMethods.find((m) => m.id === selectedWithdrawMethod)
      setBalance(balance - Number.parseFloat(withdrawAmount))
      setSuccess(
        `Successfully withdrew ₵${Number.parseFloat(withdrawAmount).toFixed(2)} to ${method?.name}. Your new balance is ₵${(balance - Number.parseFloat(withdrawAmount)).toFixed(2)}`,
      )
      setWithdrawAmount("")
      setSelectedWithdrawMethod(null)
      setLoading(false)
    }, 1500)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Quick navigation buttons */}
        <div className="mb-6 flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => router.push("/seller/browse")}>
            Browse Suppliers
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/seller/dashboard")}>
            Dashboard
          </Button>
          <Button variant="outline" size="sm" onClick={() => router.push("/seller/profile")}>
            My Profile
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
          <h1 className="text-3xl font-bold mb-2">Wallet Management</h1>
          <p className="text-muted-foreground">Deposit or withdraw funds from your seller account</p>
        </div>

        {/* Balance Card */}
        <Card className="mb-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-8">
            <p className="text-muted-foreground text-sm mb-2">Available Balance</p>
            <h2 className="text-4xl font-bold text-primary mb-2">₵{balance.toFixed(2)}</h2>
            <p className="text-sm text-muted-foreground">
              This balance is available for subscription payments and withdrawals
            </p>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab("deposit")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "deposit"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Add Money
          </button>
          <button
            onClick={() => setActiveTab("withdraw")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "withdraw"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Withdraw Money
          </button>
        </div>

        {/* Deposit Tab */}
        {activeTab === "deposit" && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Add Money to Wallet</CardTitle>
              <CardDescription>Deposit funds to pay for subscription plans</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive-foreground p-4 rounded-lg">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-lg">{success}</div>
              )}

              {/* Amount Input */}
              <div>
                <Label htmlFor="deposit-amount">Amount to Deposit (GHC)</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="deposit-amount"
                    type="number"
                    placeholder="Enter amount"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    min="0"
                    step="0.01"
                    disabled={loading}
                    className="flex-1"
                  />
                  <Button variant="outline" onClick={() => setDepositAmount("100")} disabled={loading}>
                    ₵100
                  </Button>
                  <Button variant="outline" onClick={() => setDepositAmount("500")} disabled={loading}>
                    ₵500
                  </Button>
                  <Button variant="outline" onClick={() => setDepositAmount("1000")} disabled={loading}>
                    ₵1000
                  </Button>
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <Label className="mb-4 block">Select Deposit Method</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {depositMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedDepositMethod(method.id)}
                      disabled={loading}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedDepositMethod === method.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      } ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <p className="font-semibold">{method.name}</p>
                          <p className="text-xs text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Deposit Button */}
              <div className="flex gap-4 pt-4 border-t">
                <Button variant="outline" onClick={() => router.back()} disabled={loading}>
                  Cancel
                </Button>
                <Button
                  onClick={handleDeposit}
                  className="flex-1"
                  disabled={loading || !depositAmount || !selectedDepositMethod}
                >
                  {loading ? "Processing..." : `Deposit ₵${depositAmount || "0.00"}`}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Withdraw Tab */}
        {activeTab === "withdraw" && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Withdraw Money</CardTitle>
              <CardDescription>Transfer funds from your wallet to your preferred method</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive-foreground p-4 rounded-lg">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-lg">{success}</div>
              )}

              {/* Amount Input */}
              <div>
                <Label htmlFor="withdraw-amount">Amount to Withdraw (GHC)</Label>
                <div className="flex gap-2 mt-2">
                  <Input
                    id="withdraw-amount"
                    type="number"
                    placeholder="Enter amount"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    min="0"
                    max={balance}
                    step="0.01"
                    disabled={loading}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    onClick={() => setWithdrawAmount(Math.min(100, balance).toString())}
                    disabled={loading}
                  >
                    ₵100
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setWithdrawAmount(Math.min(500, balance).toString())}
                    disabled={loading}
                  >
                    ₵500
                  </Button>
                  <Button variant="outline" onClick={() => setWithdrawAmount(balance.toString())} disabled={loading}>
                    All
                  </Button>
                </div>
              </div>

              {/* Withdrawal Methods */}
              <div>
                <Label className="mb-4 block">Select Withdrawal Method</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {withdrawMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedWithdrawMethod(method.id)}
                      disabled={loading}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedWithdrawMethod === method.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      } ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <p className="font-semibold">{method.name}</p>
                          <p className="text-xs text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Withdrawal Button */}
              <div className="flex gap-4 pt-4 border-t">
                <Button variant="outline" onClick={() => router.back()} disabled={loading}>
                  Cancel
                </Button>
                <Button
                  onClick={handleWithdraw}
                  className="flex-1"
                  disabled={
                    loading || !withdrawAmount || !selectedWithdrawMethod || Number.parseFloat(withdrawAmount) > balance
                  }
                >
                  {loading ? "Processing..." : `Withdraw ₵${withdrawAmount || "0.00"}`}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>View your recent wallet transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No transactions yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="border rounded-lg p-4 flex items-center justify-between hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold">{tx.id}</h4>
                        <Badge className={getStatusColor(tx.status)}>{tx.status}</Badge>
                        <Badge variant="outline">{tx.type === "deposit" ? "Deposit" : "Withdrawal"}</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div>
                          <p className="text-xs uppercase">Date</p>
                          <p className="font-medium text-foreground">{tx.date}</p>
                        </div>
                        <div>
                          <p className="text-xs uppercase">Method</p>
                          <p className="font-medium text-foreground">{tx.method}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${tx.type === "deposit" ? "text-green-600" : "text-red-600"}`}>
                        {tx.type === "deposit" ? "+" : "-"}₵{tx.amount.toFixed(2)}
                      </p>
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
