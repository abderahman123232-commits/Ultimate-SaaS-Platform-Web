import { useState } from 'react'
import { Bell, Globe, Lock, Palette, User, Shield, Zap, Monitor } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Header } from '@/components/layout/header'

const settingsSections = [
  { id: 'general', label: 'General', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Zap },
  { id: 'advanced', label: 'Advanced', icon: Monitor },
]

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general')

  return (
    <div>
      <Header title="Settings" subtitle="Configure your platform preferences and settings." />
      <div className="p-4 lg:p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-56 shrink-0">
            <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveTab(section.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                    activeTab === section.id
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <section.icon className="h-4 w-4" />
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'general' && (
              <Card>
                <CardHeader><CardTitle className="text-base font-semibold">General Settings</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2"><Label>Workspace Name</Label><Input defaultValue="Acme Corp" /></div>
                    <div className="space-y-2"><Label>Workspace Slug</Label><Input defaultValue="acme-corp" /></div>
                    <div className="space-y-2"><Label>Default Language</Label><Select defaultValue="en"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="es">Spanish</SelectItem><SelectItem value="fr">French</SelectItem></SelectContent></Select></div>
                    <div className="space-y-2"><Label>Timezone</Label><Select defaultValue="utc"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="utc">UTC</SelectItem><SelectItem value="est">EST</SelectItem><SelectItem value="pst">PST</SelectItem></SelectContent></Select></div>
                  </div>
                  <Separator />
                  <Button>Save Changes</Button>
                </CardContent>
              </Card>
            )}

            {activeTab === 'notifications' && (
              <Card>
                <CardHeader><CardTitle className="text-base font-semibold">Notification Preferences</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  {[
                    { label: 'Email Notifications', desc: 'Receive notifications via email', defaultChecked: true },
                    { label: 'Push Notifications', desc: 'Receive push notifications in browser', defaultChecked: true },
                    { label: 'Slack Integration', desc: 'Send notifications to Slack', defaultChecked: false },
                    { label: 'Weekly Digest', desc: 'Receive weekly activity summary', defaultChecked: true },
                    { label: 'Billing Alerts', desc: 'Get notified about billing events', defaultChecked: true },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div><p className="text-sm font-medium">{item.label}</p><p className="text-xs text-muted-foreground">{item.desc}</p></div>
                      <Switch defaultChecked={item.defaultChecked} />
                    </div>
                  ))}
                  <Separator />
                  <Button>Save Preferences</Button>
                </CardContent>
              </Card>
            )}

            {activeTab === 'appearance' && (
              <Card>
                <CardHeader><CardTitle className="text-base font-semibold">Appearance</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Dark Mode</p><p className="text-xs text-muted-foreground">Toggle dark mode on/off</p></div><Switch defaultChecked /></div>
                  <div className="space-y-2"><Label>Theme Color</Label><div className="flex gap-3">{['hsl(217, 91%, 60%)', 'hsl(142, 76%, 36%)', 'hsl(271, 81%, 56%)', 'hsl(0, 72%, 51%)', 'hsl(38, 92%, 50%)'].map((color) => (<button key={color} className="h-8 w-8 rounded-full border-2 border-border" style={{ background: color }} />))}</div></div>
                  <Separator />
                  <Button>Save</Button>
                </CardContent>
              </Card>
            )}

            {activeTab === 'security' && (
              <Card>
                <CardHeader><CardTitle className="text-base font-semibold">Security Settings</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2"><Label>Current Password</Label><Input type="password" /></div>
                  <div className="grid md:grid-cols-2 gap-4"><div className="space-y-2"><Label>New Password</Label><Input type="password" /></div><div className="space-y-2"><Label>Confirm Password</Label><Input type="password" /></div></div>
                  <Separator />
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Two-Factor Authentication</p><p className="text-xs text-muted-foreground">Add an extra layer of security</p></div><Switch /></div>
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Session Management</p><p className="text-xs text-muted-foreground">Manage active sessions</p></div><Button variant="outline" size="sm">View Sessions</Button></div>
                  <Separator />
                  <Button>Update Security</Button>
                </CardContent>
              </Card>
            )}

            {activeTab === 'integrations' && (
              <Card>
                <CardHeader><CardTitle className="text-base font-semibold">Integrations</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { name: 'Slack', desc: 'Team communication', connected: true },
                      { name: 'GitHub', desc: 'Code repository', connected: true },
                      { name: 'Jira', desc: 'Project tracking', connected: false },
                      { name: 'Salesforce', desc: 'CRM platform', connected: false },
                      { name: 'Stripe', desc: 'Payment processing', connected: true },
                      { name: 'HubSpot', desc: 'Marketing hub', connected: false },
                    ].map((int) => (
                      <div key={int.name} className="flex items-center justify-between rounded-lg border border-border p-4">
                        <div><p className="text-sm font-medium">{int.name}</p><p className="text-xs text-muted-foreground">{int.desc}</p></div>
                        <Switch defaultChecked={int.connected} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'advanced' && (
              <Card>
                <CardHeader><CardTitle className="text-base font-semibold">Advanced Settings</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Developer Mode</p><p className="text-xs text-muted-foreground">Enable developer tools and debug mode</p></div><Switch /></div>
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">API Access</p><p className="text-xs text-muted-foreground">Enable API key generation</p></div><Switch defaultChecked /></div>
                  <div className="space-y-2"><Label>API Rate Limit</Label><Select defaultValue="100"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="50">50 requests/min</SelectItem><SelectItem value="100">100 requests/min</SelectItem><SelectItem value="500">500 requests/min</SelectItem><SelectItem value="1000">1000 requests/min</SelectItem></SelectContent></Select></div>
                  <Separator />
                  <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                    <p className="text-sm font-medium text-red-400 mb-1">Danger Zone</p>
                    <p className="text-xs text-muted-foreground mb-3">Permanently delete your workspace and all data.</p>
                    <Button variant="destructive" size="sm">Delete Workspace</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
