import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Shield, Building2, Users, DollarSign, Activity, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Header } from '@/components/layout/header'
import { StatsCard } from '@/components/shared/stats-card'
import { tenants, systemMetrics, revenueChartData } from '@/data/mock-data'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { getStatusColor } from '@/lib/utils'

export function AdminPage() {
  return (
    <div>
      <Header title="Admin Dashboard" subtitle="Platform-wide administration and oversight." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Total Tenants" value={tenants.length} change={15} trend="up" icon={Building2} />
          <StatsCard label="Total Users" value={formatNumber(325)} change={12.5} trend="up" icon={Users} />
          <StatsCard label="MRR" value={formatCurrency(49250)} change={8.3} trend="up" icon={DollarSign} />
          <StatsCard label="Uptime" value="99.97%" change={0.02} trend="up" icon={Activity} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* System Health */}
          <Card>
            <CardHeader><CardTitle className="text-base font-semibold">System Health</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div><div className="flex justify-between text-sm mb-1"><span>CPU Usage</span><span>{systemMetrics.cpu.usage}%</span></div><Progress value={systemMetrics.cpu.usage} /></div>
              <div><div className="flex justify-between text-sm mb-1"><span>Memory</span><span>{systemMetrics.memory.usage}% ({systemMetrics.memory.total}GB)</span></div><Progress value={systemMetrics.memory.usage} /></div>
              <div><div className="flex justify-between text-sm mb-1"><span>Storage</span><span>{systemMetrics.storage.usage}% ({systemMetrics.storage.total}GB)</span></div><Progress value={systemMetrics.storage.usage} /></div>
              <div className="pt-4 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Requests/min</span><p className="font-medium">{systemMetrics.requests.current}/{systemMetrics.requests.limit}</p></div>
                  <div><span className="text-muted-foreground">Errors</span><p className="font-medium text-emerald-400">{systemMetrics.errorRate}%</p></div>
                  <div><span className="text-muted-foreground">Response Time</span><p className="font-medium">{systemMetrics.responseTime}ms</p></div>
                  <div><span className="text-muted-foreground">Active Connections</span><p className="font-medium">{systemMetrics.activeConnections}</p></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Revenue Overview */}
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-base font-semibold">Platform Revenue</CardTitle></CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueChartData}>
                    <defs><linearGradient id="revA" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} /><stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} /></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                    <XAxis dataKey="name" stroke="hsl(240, 5%, 64.9%)" fontSize={12} />
                    <YAxis stroke="hsl(240, 5%, 64.9%)" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }} formatter={(v: unknown) => [formatCurrency(Number(v)), 'Revenue']} />
                    <Area type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" fill="url(#revA)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tenants Overview */}
        <Card>
          <CardHeader><CardTitle className="text-base font-semibold">Tenants Overview</CardTitle></CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {tenants.map((tenant) => (
                <div key={tenant.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                      <Building2 className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{tenant.name}</p>
                      <p className="text-xs text-muted-foreground">{tenant.users} users &middot; {tenant.plan}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={`${getStatusColor(tenant.status)} text-[10px] capitalize`}>{tenant.status}</Badge>
                    <Badge variant="secondary" className="text-[10px] capitalize">{tenant.plan}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
