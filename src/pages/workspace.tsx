import { Plus, Settings, Users, FolderOpen, ExternalLink, MoreHorizontal } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { workspaces, teamMembers } from '@/data/mock-data'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getInitials, formatDate } from '@/lib/utils'

const moduleColors: Record<string, string> = {
  analytics: 'bg-blue-500/10 text-blue-400',
  crm: 'bg-emerald-500/10 text-emerald-400',
  'project-management': 'bg-purple-500/10 text-purple-400',
  'file-storage': 'bg-amber-500/10 text-amber-400',
  notification: 'bg-rose-500/10 text-rose-400',
  marketing: 'bg-cyan-500/10 text-cyan-400',
}

export function WorkspacePage() {
  return (
    <div>
      <Header title="Workspace Overview" subtitle="Manage your workspaces and team environments." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Workspaces</h2>
            <p className="text-sm text-muted-foreground">{workspaces.length} workspaces active</p>
          </div>
          <Button><Plus className="h-4 w-4 mr-2" /> New Workspace</Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {workspaces.map((ws) => (
            <Card key={ws.id} className="group hover:border-primary/30 transition-all duration-300">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <FolderOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{ws.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">Created {formatDate(ws.createdAt)}</p>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{ws.description}</p>
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {ws.members} members</span>
                  <span className="flex items-center gap-1"><Settings className="h-3.5 w-3.5" /> {ws.owner}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ws.modules.map((mod) => (
                    <Badge key={mod} variant="secondary" className={`text-[10px] ${moduleColors[mod] || ''}`}>
                      {mod.replace('-', ' ')}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Workspace Members */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">Team Members</CardTitle>
            <Button variant="outline" size="sm"><Plus className="h-3.5 w-3.5 mr-1" /> Invite</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs bg-muted">{getInitials(member.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px] capitalize">{member.role}</Badge>
                    <Badge variant={member.status === 'active' ? 'default' : 'secondary'} className="text-[10px]">
                      {member.status}
                    </Badge>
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
