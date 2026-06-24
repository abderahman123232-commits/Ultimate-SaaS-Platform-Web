import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts'
import { Users, DollarSign, Activity, Clock, TrendingUp, ArrowUpRight, Zap, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatsCard } from '@/components/shared/stats-card'
import { ActivityFeed } from '@/components/shared/activity-feed'
import { Header } from '@/components/layout/header'
import { analyticsMetrics, revenueChartData, userGrowthData, activities } from '@/data/mock-data'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatNumber } from '@/lib/utils'

export function DashboardPage() {
  return (
    <div>
      <Header title="SaaS Dashboard" subtitle="Welcome back, Alex. Here's your overview." />
      <div className="p-4 lg:p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Active Users" value={formatNumber(analyticsMetrics[0].value)} change={analyticsMetrics[0].change} trend="up" icon={Users} variant="default" />
          <StatsCard label="Monthly Revenue" value={formatCurrency(analyticsMetrics[1].value)} change={analyticsMetrics[1].change} trend="up" icon={DollarSign} variant="success" />
          <StatsCard label="Service Uptime" value={`${analyticsMetrics[2].value}%`} change={analyticsMetrics[2].change} trend="up" icon={Activity} variant="warning" />
          <StatsCard label="Avg Response Time" value={`${analyticsMetrics[3].value}ms`} change={analyticsMetrics[3].change} trend="down" icon={Clock} variant="danger" />
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">Revenue Overview</CardTitle>
              <Badge variant="secondary" className="text-xs">This Year</Badge>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueChartData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                    <XAxis dataKey="name" stroke="hsl(240, 5%, 64.9%)" fontSize={12} />
                    <YAxis stroke="hsl(240, 5%, 64.9%)" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip
                      contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }}
                      labelStyle={{ color: 'hsl(0, 0%, 98%)' }}
                      formatter={(value: unknown) => [formatCurrency(Number(value)), 'Revenue']}
                    />
                    <Area type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" fill="url(#revenueGradient)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* User Growth Chart */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">User Growth</CardTitle>
              <Badge variant="secondary" className="text-xs">+12.5%</Badge>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                    <XAxis dataKey="name" stroke="hsl(240, 5%, 64.9%)" fontSize={12} />
                    <YAxis stroke="hsl(240, 5%, 64.9%)" fontSize={12} />
                    <Tooltip
                      contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }}
                      labelStyle={{ color: 'hsl(0, 0%, 98%)' }}
                      formatter={(value: unknown) => [Number(value), 'Users']}
                    />
                    <Bar dataKey="value" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="previous" fill="hsl(240, 5%, 14.9%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { icon: Zap, label: 'Create New Workspace', desc: 'Set up a new team workspace' },
                { icon: Users, label: 'Invite Team Members', desc: 'Add members to your workspace' },
                { icon: TrendingUp, label: 'View Analytics Report', desc: 'Check your usage metrics' },
                { icon: Sparkles, label: 'Explore Marketplace', desc: 'Discover new applications' },
              ].map((action) => (
                <div key={action.label} className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted/50 transition-colors cursor-pointer group">
                  <div className="rounded-lg bg-primary/10 p-2 group-hover:bg-primary/20 transition-colors">
                    <action.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{action.label}</p>
                    <p className="text-xs text-muted-foreground">{action.desc}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Activity Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityFeed activities={activities.slice(0, 5)} />
            </CardContent>
          </Card>

          {/* Module Usage */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Module Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Analytics', value: 85 }, { name: 'CRM', value: 62 },
                    { name: 'Project', value: 78 }, { name: 'Storage', value: 91 },
                    { name: 'Notif', value: 73 },
                  ]} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                    <XAxis type="number" stroke="hsl(240, 5%, 64.9%)" fontSize={12} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                    <YAxis dataKey="name" type="category" stroke="hsl(240, 5%, 64.9%)" fontSize={12} width={70} />
                    <Tooltip
                      contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }}
                    />
                    <Bar dataKey="value" fill="hsl(217, 91%, 60%)" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
