import { FileText, Plus } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ComplaintPage() {
  return (
    <div className="min-h-screen p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Complaints</h1>
        <p className="text-muted-foreground">Track and manage your complaints</p>
      </header>

      <Button className="w-full mb-6 gap-2">
        <Plus className="w-5 h-5" />
        New Complaint
      </Button>

      {/* Complaints List */}
      <div className="space-y-4">
        {[
          { id: "C001", title: "Service Issue", status: "In Progress", date: "2 days ago" },
          { id: "C002", title: "Billing Error", status: "Resolved", date: "1 week ago" },
          { id: "C003", title: "Technical Problem", status: "Pending", date: "3 days ago" },
        ].map((complaint) => (
          <Card key={complaint.id} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{complaint.title}</h3>
                  <p className="text-sm text-muted-foreground">ID: {complaint.id}</p>
                </div>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${
                  complaint.status === "Resolved"
                    ? "bg-green-500/10 text-green-600"
                    : complaint.status === "In Progress"
                      ? "bg-accent/10 text-accent"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {complaint.status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{complaint.date}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
