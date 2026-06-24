import { Search, Building2, Users, CreditCard, MoreHorizontal, Globe, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { tenants } from '@/data/mock-data'
import { formatDate, getStatusColor } from '@/lib/utils'
import { StatsCard } from '@/components/shared/stats-card'

export function TenantPage() {
  return (
    <div>
      <Header title="Tenant Management" subtitle="Manage all tenants across the platform." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Total Tenants" value={tenants.length} change={15} trend="up" icon={Building2} />
          <StatsCard label="Active" value={tenants.filter(t => t.status === 'active').length} icon={Globe} variant="success" />
          <StatsCard label="Total Users" value={tenants.reduce((a, b) => a + b.users, 0)} icon={Users} variant="warning" />
          <StatsCard label="Avg Users/Tenant" value={Math.round(tenants.reduce((a, b) => a + b.users, 0) / tenants.length)} icon={CreditCard} variant="default" />
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search tenants..." className="pl-9" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plans</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="starter">Starter</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="business">Business</SelectItem>
              <SelectItem value="enterprise">Enterprise</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardContent className="p-0 divide-y divide-border">
            {tenants.map((tenant) => (
              <div key={tenant.id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{tenant.name}</p>
                      <Badge className={`${getStatusColor(tenant.status)} text-[10px] capitalize`}>{tenant.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {tenant.users} users</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Created {formatDate(tenant.createdAt)}</span>
                      <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> {tenant.slug}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-[10px] capitalize">{tenant.plan}</Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Select({ defaultValue, className, children }: { defaultValue: string; className?: string; children: React.ReactNode }) {
  return (
    <select className={`h-10 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className || ''}`} defaultValue={defaultValue}>
      {children}
    </select>
  )
}
function SelectTrigger({ children, className }: { children: React.ReactNode; className?: string }) { return <>{children}</> }
function SelectValue() { return null }
function SelectContent({ children }: { children: React.ReactNode }) { return <>{children}</> }
function SelectItem({ value, children }: { value: string; children: React.ReactNode }) { return <option value={value}>{children}</option> }
