import { Settings, Bell, Shield, HelpCircle, LogOut } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function AccountPage() {
  return (
    <div className="min-h-screen p-6">
      {/* Profile Header */}
      <Card className="p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Avatar className="w-16 h-16">
            <AvatarFallback className="bg-primary text-primary-foreground text-xl">JD</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold">John Doe</h2>
            <p className="text-sm text-muted-foreground">john.doe@example.com</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">12</p>
            <p className="text-xs text-muted-foreground">Bills Paid</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">3</p>
            <p className="text-xs text-muted-foreground">Active</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">5</p>
            <p className="text-xs text-muted-foreground">Resolved</p>
          </div>
        </div>
      </Card>

      {/* Menu Items */}
      <div className="space-y-2">
        {[
          { icon: Settings, label: "Settings", color: "text-primary" },
          { icon: Bell, label: "Notifications", color: "text-accent" },
          { icon: Shield, label: "Privacy & Security", color: "text-primary" },
          { icon: HelpCircle, label: "Help & Support", color: "text-accent" },
        ].map((item, i) => (
          <Card key={i} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="font-medium">{item.label}</span>
            </div>
          </Card>
        ))}

        <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer border-destructive/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center text-destructive">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-medium text-destructive">Logout</span>
          </div>
        </Card>
      </div>
    </div>
  )
}
