import { FileBarChart, Download, Clock, FileText, BarChart3, Users, DollarSign, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Header } from '@/components/layout/header'
import { usageReports } from '@/data/mock-data'
import { formatDate, getStatusColor } from '@/lib/utils'

const typeIcons: Record<string, React.ElementType> = {
  billing: DollarSign,
  usage: BarChart3,
  users: Users,
  performance: Activity,
}

export function ReportsPage() {
  return (
    <div>
      <Header title="Reports Center" subtitle="Generate and download platform reports." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Reports</h2>
            <p className="text-sm text-muted-foreground">{usageReports.length} reports available</p>
          </div>
          <Button><FileBarChart className="h-4 w-4 mr-2" /> Generate Report</Button>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="usage">Usage</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {['all', 'billing', 'usage', 'users', 'performance'].map((tab) => (
            <TabsContent key={tab} value={tab}>
              <div className="grid md:grid-cols-2 gap-4">
                {usageReports
                  .filter((r) => tab === 'all' || r.type === tab)
                  .map((report) => {
                    const Icon = typeIcons[report.type] || FileText
                    return (
                      <Card key={report.id} className="group hover:border-primary/30 transition-all duration-300">
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className="rounded-lg bg-primary/10 p-2.5 group-hover:bg-primary/20 transition-colors">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <h3 className="text-sm font-semibold">{report.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="secondary" className="text-[10px] capitalize">{report.type}</Badge>
                                  <Badge className={`${getStatusColor(report.status)} text-[10px] capitalize`}>{report.status.replace('_', ' ')}</Badge>
                                </div>
                                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {report.period}</span>
                                  <span>{formatDate(report.createdAt)}</span>
                                </div>
                              </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Download className="h-3.5 w-3.5" />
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
