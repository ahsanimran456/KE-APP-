import { Receipt, Download, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function BillPage() {
  return (
    <div className="min-h-screen p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold mb-2">My Bills</h1>
        <p className="text-muted-foreground">View and manage your bills</p>
      </header>

      {/* Current Bill */}
      <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium">Current Bill</span>
          <Calendar className="w-5 h-5" />
        </div>
        <div className="mb-4">
          <p className="text-sm text-primary-foreground/80 mb-1">Amount Due</p>
          <h2 className="text-4xl font-bold">$245.50</h2>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Due: Dec 31, 2024</span>
          <Button variant="secondary" size="sm">
            Pay Now
          </Button>
        </div>
      </Card>

      {/* Bill History */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Bill History</h2>
        <div className="space-y-3">
          {[
            { month: "November 2024", amount: "$225.00", status: "Paid", date: "Nov 15" },
            { month: "October 2024", amount: "$230.00", status: "Paid", date: "Oct 15" },
            { month: "September 2024", amount: "$220.00", status: "Paid", date: "Sep 15" },
          ].map((bill, i) => (
            <Card key={i} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Receipt className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{bill.month}</h3>
                    <p className="text-sm text-muted-foreground">{bill.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-semibold">{bill.amount}</p>
                    <span className="text-xs text-green-600">{bill.status}</span>
                  </div>
                  <button className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
