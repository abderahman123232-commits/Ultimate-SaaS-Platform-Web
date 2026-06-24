import { Bell, Info, AlertTriangle, CheckCircle, XCircle, CheckCheck, Settings } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Header } from '@/components/layout/header'
import { notifications } from '@/data/mock-data'
import { cn } from '@/lib/utils'

const typeConfig = {
  info: { icon: Info, color: 'bg-blue-500/10 text-blue-400' },
  warning: { icon: AlertTriangle, color: 'bg-amber-500/10 text-amber-400' },
  success: { icon: CheckCircle, color: 'bg-emerald-500/10 text-emerald-400' },
  error: { icon: XCircle, color: 'bg-red-500/10 text-red-400' },
}

export function NotificationsPage() {
  const unread = notifications.filter((n) => !n.read)

  return (
    <div>
      <Header title="Notifications Center" subtitle="Stay updated with the latest activities and alerts." />
      <div className="p-4 lg:p-6 space-y-6 max-w-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <span className="text-lg font-semibold">Notifications</span>
            {unread.length > 0 && (
              <Badge className="ml-1">{unread.length} unread</Badge>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm"><CheckCheck className="h-4 w-4 mr-1" /> Mark all read</Button>
            <Button variant="ghost" size="sm"><Settings className="h-4 w-4" /></Button>
          </div>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread ({unread.length})</TabsTrigger>
          </TabsList>

          {['all', 'unread'].map((tab) => (
            <TabsContent key={tab} value={tab}>
              <Card>
                <CardContent className="p-0 divide-y divide-border">
                  {notifications
                    .filter((n) => tab === 'all' || !n.read)
                    .map((notif) => {
                      const config = typeConfig[notif.type]
                      const Icon = config.icon
                      return (
                        <div key={notif.id} className={cn('flex items-start gap-4 p-4 transition-colors hover:bg-muted/30', !notif.read && 'bg-primary/5')}>
                          <div className={cn('rounded-lg p-2', config.color)}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <p className="text-sm font-medium">{notif.title}</p>
                              <span className="text-xs text-muted-foreground shrink-0 ml-2">{notif.timestamp}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{notif.message}</p>
                          </div>
                          {!notif.read && <span className="h-2 w-2 rounded-full bg-primary shrink-0 mt-2" />}
                        </div>
                      )
                    })}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
