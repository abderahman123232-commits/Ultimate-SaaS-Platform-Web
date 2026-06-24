import { useState } from 'react'
import { Search, Star, Download, ExternalLink, ArrowUpRight, Check, TrendingUp, FileText, Brain, Zap, HeartHandshake, FileBarChart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Header } from '@/components/layout/header'
import { marketplaceApps } from '@/data/mock-data'
import { formatCurrency } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  TrendingUp, FileText, Brain, Zap, HeartHandshake, FileBarChart,
}

export function MarketplacePage() {
  const [search, setSearch] = useState('')
  const filtered = marketplaceApps.filter(
    (app) => app.name.toLowerCase().includes(search.toLowerCase()) ||
    app.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <Header title="Applications Marketplace" subtitle="Discover and install powerful applications for your workspace." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search marketplace..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Download className="h-3.5 w-3.5" /> {marketplaceApps.reduce((a, b) => a + b.subscribers, 0).toLocaleString()} total installs</span>
          </div>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Apps</TabsTrigger>
            <TabsTrigger value="installed">Installed</TabsTrigger>
            <TabsTrigger value="featured">Featured</TabsTrigger>
          </TabsList>

          {['all', 'installed', 'featured'].map((tab) => (
            <TabsContent key={tab} value={tab}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered
                  .filter((app) => tab === 'all' || (tab === 'installed' && app.isInstalled) || (tab === 'featured' && app.featured))
                  .map((app) => {
                    const Icon = iconMap[app.icon] || TrendingUp
                    return (
                      <Card key={app.id} className="group hover:border-primary/30 transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="rounded-lg bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            {app.featured && <Badge className="text-[10px]">Featured</Badge>}
                          </div>
                          <h3 className="font-semibold mb-1">{app.name}</h3>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{app.description}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                            <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-500 text-amber-500" /> {app.rating}</span>
                            <span>{app.subscribers.toLocaleString()} users</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold">{app.price === 0 ? 'Free' : formatCurrency(app.price)}</span>
                            <Button size="sm" variant={app.isInstalled ? 'secondary' : 'default'}>
                              {app.isInstalled ? (
                                <><Check className="h-3.5 w-3.5 mr-1" /> Installed</>
                              ) : 'Install'}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
