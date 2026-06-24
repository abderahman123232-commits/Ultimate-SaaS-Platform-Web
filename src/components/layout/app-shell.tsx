import { Outlet } from 'react-router-dom'
import { Sidebar } from './sidebar'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'

export function AppShell() {
  const { sidebarOpen } = useAppStore()

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main
        className={cn(
          'flex-1 transition-all duration-300',
          sidebarOpen ? 'ml-64' : 'ml-16'
        )}
      >
        <Outlet />
      </main>
    </div>
  )
}
