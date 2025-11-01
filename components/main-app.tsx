"use client"

import { useState } from "react"
import { Home, Compass, FileText, Receipt, User } from "lucide-react"
import { HomePage } from "./pages/home-page"
import { DiscoverPage } from "./pages/discover-page"
import { ComplaintPage } from "./pages/complaint-page"
import { BillPage } from "./pages/bill-page"
import { AccountPage } from "./pages/account-page"

type Tab = "home" | "discover" | "complaint" | "bill" | "account"

export function MainApp() {
  const [activeTab, setActiveTab] = useState<Tab>("home")

  const renderPage = () => {
    switch (activeTab) {
      case "home":
        return <HomePage />
      case "discover":
        return <DiscoverPage />
      case "complaint":
        return <ComplaintPage />
      case "bill":
        return <BillPage />
      case "account":
        return <AccountPage />
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">{renderPage()}</main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-4">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activeTab === "home" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => setActiveTab("discover")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activeTab === "discover" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-xs font-medium">Discover</span>
          </button>

          <button
            onClick={() => setActiveTab("complaint")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activeTab === "complaint" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs font-medium">Complaint</span>
          </button>

          <button
            onClick={() => setActiveTab("bill")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activeTab === "bill" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Receipt className="w-5 h-5" />
            <span className="text-xs font-medium">My Bill</span>
          </button>

          <button
            onClick={() => setActiveTab("account")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activeTab === "account" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-xs font-medium">Account</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
