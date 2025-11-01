import { Bell, Search, Receipt, FileText } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-br from-primary to-accent text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="text-sm text-primary-foreground/80">Good to see you again</p>
          </div>
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <Bell className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search services..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-white/30"
          />
        </div>
      </header>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <Receipt className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">Pay Bill</h3>
              <p className="text-sm text-muted-foreground">Quick payment</p>
            </Card>

            <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-3">
                <FileText className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-1">New Complaint</h3>
              <p className="text-sm text-muted-foreground">Report issue</p>
            </Card>
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <Card className="divide-y">
            <div className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-medium">Bill Payment</h3>
                <p className="text-sm text-muted-foreground">2 days ago</p>
              </div>
              <span className="text-sm font-semibold text-primary">$125.00</span>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-medium">Service Request</h3>
                <p className="text-sm text-muted-foreground">5 days ago</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent font-medium">Completed</span>
            </div>
          </Card>
        </section>

        {/* Banner */}
        <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground p-6">
          <h3 className="text-xl font-bold mb-2">Special Offer</h3>
          <p className="text-sm text-primary-foreground/90 mb-4">Get 10% off on your next bill payment</p>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </Card>
      </div>
    </div>
  )
}
