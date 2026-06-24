import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Blocks, AppWindow, CreditCard, Receipt,
  BarChart3, Users, Bell, Settings, Shield, Building2, Monitor,
  FileBarChart, ChevronLeft, ChevronRight, UserCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface NavItem {
  label: string
  icon: React.ElementType
  href: string
  badge?: number
}

const mainNav: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Workspace', icon: Blocks, href: '/workspace' },
  { label: 'Marketplace', icon: AppWindow, href: '/marketplace' },
  { label: 'Services', icon: Blocks, href: '/services' },
  { label: 'Subscriptions', icon: CreditCard, href: '/subscriptions' },
  { label: 'Billing', icon: Receipt, href: '/billing' },
  { label: 'Analytics', icon: BarChart3, href: '/analytics' },
  { label: 'Team', icon: Users, href: '/team' },
  { label: 'Notifications', icon: Bell, href: '/notifications', badge: 3 },
  { label: 'Profile', icon: UserCircle, href: '/profile' },
  { label: 'Settings', icon: Settings, href: '/settings' },
]

const adminNav: NavItem[] = [
  { label: 'Admin', icon: Shield, href: '/admin' },
  { label: 'Tenants', icon: Building2, href: '/tenants' },
  { label: 'Monitoring', icon: Monitor, href: '/monitoring' },
  { label: 'Reports', icon: FileBarChart, href: '/reports' },
]

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppStore()
  const location = useLocation()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-sidebar transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      <div className="flex h-16 items-center justify-between px-4">
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">S</span>
            </div>
            <span className="text-sm font-semibold">SaaS Platform</span>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="ml-auto">
          {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
      </div>

      <Separator />

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {mainNav.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
              location.pathname === item.href
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span className="flex-1">{item.label}</span>}
            {sidebarOpen && item.badge && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/20 px-1 text-[10px] font-medium text-primary">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}

        {sidebarOpen && <Separator className="my-2" />}

        {sidebarOpen && <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Administration</p>}

        {adminNav.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
              location.pathname === item.href
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span className="flex-1">{item.label}</span>}
          </NavLink>
        ))}
      </div>

      {sidebarOpen && (
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-medium text-primary">
              AR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Alex Rivera</p>
              <p className="text-xs text-muted-foreground truncate">Admin</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
