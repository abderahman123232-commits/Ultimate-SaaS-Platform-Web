import { Activity, Clock, AlertTriangle, CheckCircle, Server, Wifi, HardDrive, Cpu } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { systemMetrics } from '@/data/mock-data'
import { Progress } from '@/components/ui/progress'
import { StatsCard } from '@/components/shared/stats-card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const services = [
  { name: 'API Gateway', status: 'operational', uptime: '99.99%', latency: '12ms' },
  { name: 'Authentication', status: 'operational', uptime: '99.97%', latency: '45ms' },
  { name: 'Database Cluster', status: 'operational', uptime: '99.99%', latency: '8ms' },
  { name: 'File Storage', status: 'operational', uptime: '99.95%', latency: '34ms' },
  { name: 'Notification Service', status: 'degraded', uptime: '98.50%', latency: '120ms' },
  { name: 'Analytics Engine', status: 'operational', uptime: '99.98%', latency: '67ms' },
  { name: 'Cache Layer', status: 'operational', uptime: '100%', latency: '2ms' },
]

const incidents = [
  { id: 'inc1', title: 'Notification service latency increase', status: 'investigating', severity: 'minor', time: '5 min ago' },
  { id: 'inc2', title: 'Database replication lag', status: 'resolved', severity: 'major', time: '2 hours ago' },
  { id: 'inc3', title: 'API rate limiting threshold', status: 'resolved', severity: 'minor', time: '1 day ago' },
]

export function MonitoringPage() {
  return (
    <div>
      <Header title="System Monitoring" subtitle="Real-time system health and performance monitoring." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="CPU Usage" value={`${systemMetrics.cpu.usage}%`} icon={Cpu} variant="warning" />
          <StatsCard label="Memory" value={`${systemMetrics.memory.usage}%`} icon={HardDrive} variant="default" />
          <StatsCard label="Uptime" value={systemMetrics.uptime} icon={Activity} variant="success" />
          <StatsCard label="Response Time" value={`${systemMetrics.responseTime}ms`} icon={Clock} variant="danger" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Services */}
          <Card>
            <CardHeader><CardTitle className="text-base font-semibold">Services Status</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {services.map((s) => (
                  <div key={s.name} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <div className={`h-2 w-2 rounded-full ${s.status === 'operational' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <span className="text-sm">{s.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{s.uptime}</span>
                      <span>{s.latency}</span>
                      <Badge variant={s.status === 'operational' ? 'default' : 'secondary'} className="text-[10px] capitalize">{s.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Incidents */}
          <Card>
            <CardHeader><CardTitle className="text-base font-semibold">Recent Incidents</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {incidents.map((inc) => (
                  <div key={inc.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
                    {inc.severity === 'major' ? (
                      <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-400 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{inc.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={inc.status === 'resolved' ? 'default' : 'secondary'} className="text-[10px] capitalize">{inc.status}</Badge>
                        <span className="text-xs text-muted-foreground">{inc.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
