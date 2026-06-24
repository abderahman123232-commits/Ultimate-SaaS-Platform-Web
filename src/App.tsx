import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/app-shell'
import { LandingPage } from '@/pages/landing'
import { DashboardPage } from '@/pages/dashboard'
import { WorkspacePage } from '@/pages/workspace'
import { MarketplacePage } from '@/pages/marketplace'
import { ServicesPage } from '@/pages/services'
import { SubscriptionsPage } from '@/pages/subscriptions'
import { BillingPage } from '@/pages/billing'
import { AnalyticsPage } from '@/pages/analytics'
import { TeamPage } from '@/pages/team'
import { ProfilePage } from '@/pages/profile'
import { NotificationsPage } from '@/pages/notifications'
import { SettingsPage } from '@/pages/settings'
import { AdminPage } from '@/pages/admin'
import { TenantPage } from '@/pages/tenant'
import { MonitoringPage } from '@/pages/monitoring'
import { ReportsPage } from '@/pages/reports'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/billing" element={<BillingPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/tenants" element={<TenantPage />} />
          <Route path="/monitoring" element={<MonitoringPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
