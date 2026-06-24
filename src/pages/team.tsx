import { Plus, MoreHorizontal, Mail, Shield, UserMinus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Header } from '@/components/layout/header'
import { teamMembers } from '@/data/mock-data'
import { getInitials, getStatusColor, formatDate } from '@/lib/utils'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const roleColors: Record<string, string> = {
  owner: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  admin: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  member: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  viewer: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
}

export function TeamPage() {
  return (
    <div>
      <Header title="Team Management" subtitle="Manage your team members, roles, and permissions." />
      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {teamMembers.slice(0, 4).map((m) => (
                <Avatar key={m.id} className="h-8 w-8 border-2 border-background">
                  <AvatarFallback className="text-[10px] bg-muted">{getInitials(m.name)}</AvatarFallback>
                </Avatar>
              ))}
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-medium text-muted-foreground">
                +{teamMembers.length - 4}
              </div>
            </div>
            <span className="text-sm text-muted-foreground">{teamMembers.length} members</span>
          </div>
          <Button><Plus className="h-4 w-4 mr-2" /> Invite Member</Button>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Team Members</CardTitle>
              <div className="flex items-center gap-2">
                <Input placeholder="Search members..." className="h-8 w-48 text-xs" />
                <Select defaultValue="all">
                  <SelectTrigger className="h-8 w-32 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="owner">Owner</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="member">Member</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="text-xs bg-muted">{getInitials(member.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" /> {member.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground hidden md:block">Joined {formatDate(member.joinedAt)}</span>
                    <Badge className={`${roleColors[member.role]} text-[10px] capitalize`}>{member.role}</Badge>
                    <Badge className={`${getStatusColor(member.status)} text-[10px] capitalize`}>{member.status}</Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Roles Info */}
        <Card>
          <CardHeader><CardTitle className="text-base font-semibold">Roles & Permissions</CardTitle></CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { role: 'Owner', icon: Shield, desc: 'Full access to all features and settings', color: 'text-purple-400' },
                { role: 'Admin', icon: Shield, desc: 'Manage members, billing, and most settings', color: 'text-blue-400' },
                { role: 'Member', icon: Mail, desc: 'Access assigned tools and features', color: 'text-emerald-400' },
                { role: 'Viewer', icon: UserMinus, desc: 'Read-only access to dashboards', color: 'text-gray-400' },
              ].map((r) => (
                <div key={r.role} className="rounded-lg border border-border p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <r.icon className={`h-4 w-4 ${r.color}`} />
                    <span className="text-sm font-semibold">{r.role}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{r.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
