import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Header } from '@/components/layout/header'
import { StatsCard } from '@/components/shared/stats-card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { revenueChartData, userGrowthData, moduleUsageData } from '@/data/mock-data'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { Users, DollarSign, Activity, Clock } from 'lucide-react'

const COLORS = ['hsl(217, 91%, 60%)', 'hsl(142, 76%, 36%)', 'hsl(38, 92%, 50%)', 'hsl(271, 81%, 56%)', 'hsl(0, 72%, 51%)', 'hsl(187, 85%, 53%)', 'hsl(330, 81%, 60%)']

const pieData = [
  { name: 'Analytics', value: 35 }, { name: 'CRM', value: 25 },
  { name: 'Project Mgmt', value: 20 }, { name: 'Storage', value: 10 },
  { name: 'Other', value: 10 },
]

export function AnalyticsPage() {
  return (
    <div>
      <Header title="Usage Analytics" subtitle="Track and analyze your platform usage and performance." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Total Users" value={formatNumber(847)} change={12.5} trend="up" icon={Users} />
          <StatsCard label="Revenue" value={formatCurrency(49250)} change={8.3} trend="up" icon={DollarSign} />
          <StatsCard label="Uptime" value="99.97%" change={0.02} trend="up" icon={Activity} />
          <StatsCard label="Response Time" value="145ms" change={5.2} trend="down" icon={Clock} />
        </div>

        <Tabs defaultValue="revenue">
          <TabsList>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="modules">Modules</TabsTrigger>
            <TabsTrigger value="distribution">Distribution</TabsTrigger>
          </TabsList>

          <TabsContent value="revenue">
            <Card>
              <CardHeader><CardTitle className="text-base font-semibold">Revenue Trends</CardTitle></CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData}>
                      <defs><linearGradient id="revG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} /><stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} /></linearGradient></defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                      <XAxis dataKey="name" stroke="hsl(240, 5%, 64.9%)" fontSize={12} />
                      <YAxis stroke="hsl(240, 5%, 64.9%)" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                      <Tooltip contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }} formatter={(v: unknown) => [formatCurrency(Number(v)), 'Revenue']} />
                      <Area type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" fill="url(#revG)" strokeWidth={2} />
                      <Area type="monotone" dataKey="previous" stroke="hsl(240, 5%, 40%)" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader><CardTitle className="text-base font-semibold">User Growth</CardTitle></CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={userGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                      <XAxis dataKey="name" stroke="hsl(240, 5%, 64.9%)" fontSize={12} />
                      <YAxis stroke="hsl(240, 5%, 64.9%)" fontSize={12} />
                      <Tooltip contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }} />
                      <Bar dataKey="value" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="modules">
            <Card>
              <CardHeader><CardTitle className="text-base font-semibold">Module Usage</CardTitle></CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={moduleUsageData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
                      <XAxis type="number" stroke="hsl(240, 5%, 64.9%)" fontSize={12} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                      <YAxis dataKey="name" type="category" stroke="hsl(240, 5%, 64.9%)" fontSize={12} width={100} />
                      <Tooltip contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }} />
                      <Bar dataKey="value" fill="hsl(217, 91%, 60%)" radius={[0, 4, 4, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="distribution">
            <Card>
              <CardHeader><CardTitle className="text-base font-semibold">Module Distribution</CardTitle></CardHeader>
              <CardContent>
                <div className="h-80 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={80} outerRadius={140} dataKey="value" label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                        {pieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: 'hsl(240, 10%, 5.9%)', border: '1px solid hsl(240, 5%, 20%)', borderRadius: '8px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
