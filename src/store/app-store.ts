import { create } from 'zustand'
import type { User, Tenant, Workspace } from '@/types'
import { currentUser } from '@/data/mock-data'

interface AppState {
  user: User
  sidebarOpen: boolean
  theme: 'dark' | 'light'
  currentTenant: Tenant | null
  currentWorkspace: Workspace | null
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
  setTheme: (theme: 'dark' | 'light') => void
  setCurrentTenant: (tenant: Tenant | null) => void
  setCurrentWorkspace: (workspace: Workspace | null) => void
  setUser: (user: User) => void
}

export const useAppStore = create<AppState>((set) => ({
  user: currentUser,
  sidebarOpen: true,
  theme: 'dark',
  currentTenant: null,
  currentWorkspace: null,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
  setCurrentTenant: (tenant) => set({ currentTenant: tenant }),
  setCurrentWorkspace: (workspace) => set({ currentWorkspace: workspace }),
  setUser: (user) => set({ user }),
}))
