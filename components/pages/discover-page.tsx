import { Search, TrendingUp, Star } from "lucide-react"
import { Card } from "@/components/ui/card"

export function DiscoverPage() {
  return (
    <div className="min-h-screen p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Discover</h1>
        <p className="text-muted-foreground">Explore services and features</p>
      </header>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Trending */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Trending Now</h2>
        </div>
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center">
                  <Star className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Featured Service {i}</h3>
                  <p className="text-sm text-muted-foreground mb-2">Discover amazing features and benefits</p>
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">Popular</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
