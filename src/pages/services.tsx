import { useState } from 'react'
import { Search, Check, BarChart3, Users, UserCheck, KanbanSquare, HeadphonesIcon, Cloud, Bell, Megaphone, Puzzle, ArrowUpRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { serviceModules } from '@/data/mock-data'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  BarChart3, Users, UserCheck, KanbanSquare, HeadphonesIcon, Cloud, Bell, Megaphone, Puzzle,
}

const categoryColors: Record<string, string> = {
  Data: 'from-blue-500/20 to-blue-600/10',
  Sales: 'from-emerald-500/20 to-emerald-600/10',
  HR: 'from-purple-500/20 to-purple-600/10',
  Productivity: 'from-amber-500/20 to-amber-600/10',
  Support: 'from-rose-500/20 to-rose-600/10',
  Infrastructure: 'from-cyan-500/20 to-cyan-600/10',
  Communication: 'from-violet-500/20 to-violet-600/10',
  Marketing: 'from-pink-500/20 to-pink-600/10',
  Development: 'from-orange-500/20 to-orange-600/10',
}

export function ServicesPage() {
  const [search, setSearch] = useState('')
  const filtered = serviceModules.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <Header title="Services Catalog" subtitle="Browse and activate modular services for your workspace." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search services..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => {
            const Icon = iconMap[service.icon] || Puzzle
            return (
              <Card key={service.id} className="group relative overflow-hidden hover:border-primary/30 transition-all duration-300">
                <div className={cn('absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500', categoryColors[service.category] || '')} />
                <CardContent className="p-6 relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="rounded-lg bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant={service.status === 'active' ? 'default' : 'secondary'} className="text-[10px] capitalize">
                      {service.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <h3 className="font-semibold mb-1">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{service.description}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                    <Badge variant="outline" className="text-[10px]">{service.category}</Badge>
                    <span>{service.subscribers.toLocaleString()} users</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">
                      {service.price === 0 ? 'Free' : formatCurrency(service.price) + '/mo'}
                    </span>
                    <Button size="sm" variant={service.isInstalled ? 'secondary' : 'default'}>
                      {service.isInstalled ? <><Check className="h-3.5 w-3.5 mr-1" /> Active</> : 'Activate'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
