export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: 'guest' | 'subscriber' | 'workspace_owner' | 'team_member' | 'admin' | 'platform_manager'
  tenantId: string
  workspaceId: string
  joinedAt: string
}

export interface Tenant {
  id: string
  name: string
  slug: string
  logo: string
  plan: PlanType
  status: 'active' | 'inactive' | 'suspended'
  users: number
  createdAt: string
  ownerId: string
}

export type PlanType = 'free' | 'starter' | 'professional' | 'business' | 'enterprise'

export interface Plan {
  id: PlanType
  name: string
  price: number
  currency: string
  interval: 'monthly' | 'yearly'
  description: string
  features: string[]
  highlighted: boolean
  cta: string
  popular?: boolean
}

export interface Subscription {
  id: string
  tenantId: string
  planId: PlanType
  status: 'active' | 'trial' | 'cancelled' | 'expired' | 'pending'
  startDate: string
  endDate: string
  autoRenew: boolean
  trialEndsAt?: string
}

export interface Invoice {
  id: string
  tenantId: string
  number: string
  date: string
  dueDate: string
  amount: number
  currency: string
  status: 'paid' | 'unpaid' | 'overdue' | 'cancelled'
  description: string
  items: InvoiceItem[]
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface PaymentMethod {
  id: string
  type: 'card' | 'paypal' | 'bank'
  last4?: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
  isDefault: boolean
  email?: string
}

export interface Workspace {
  id: string
  name: string
  description: string
  tenantId: string
  members: number
  createdAt: string
  owner: string
  modules: string[]
}

export interface TeamMember {
  id: string
  userId: string
  workspaceId: string
  name: string
  email: string
  avatar: string
  role: 'owner' | 'admin' | 'member' | 'viewer'
  status: 'active' | 'invited' | 'inactive'
  joinedAt: string
}

export interface ServiceModule {
  id: string
  name: string
  description: string
  icon: string
  category: string
  status: 'active' | 'coming_soon' | 'beta'
  subscribers: number
  rating: number
  price: number
  isInstalled: boolean
}

export interface AppItem {
  id: string
  name: string
  description: string
  icon: string
  category: string
  rating: number
  subscribers: number
  price: number
  isInstalled: boolean
  featured: boolean
}

export interface AnalyticsMetric {
  label: string
  value: number
  change: number
  trend: 'up' | 'down'
  icon: string
}

export interface ChartDataPoint {
  name: string
  value: number
  previous?: number
}

export interface Activity {
  id: string
  user: string
  action: string
  target: string
  timestamp: string
  avatar: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  read: boolean
  timestamp: string
}

export interface UsageReport {
  id: string
  name: string
  period: string
  type: 'billing' | 'usage' | 'users' | 'performance'
  status: 'completed' | 'in_progress' | 'pending'
  createdAt: string
  url?: string
}

export interface BillingSummary {
  currentMonth: number
  lastMonth: number
  average: number
  estimated: number
  currency: string
}
