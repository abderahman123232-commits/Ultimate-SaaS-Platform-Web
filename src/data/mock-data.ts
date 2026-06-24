import type {
  User, Tenant, Plan, Subscription, Invoice, PaymentMethod,
  Workspace, TeamMember, ServiceModule, AppItem,
  AnalyticsMetric, ChartDataPoint, Activity, Notification,
  UsageReport, BillingSummary
} from '@/types'

export const currentUser: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex@acmecorp.com',
  avatar: '',
  role: 'admin',
  tenantId: 't1',
  workspaceId: 'w1',
  joinedAt: '2024-01-15',
}

export const tenants: Tenant[] = [
  { id: 't1', name: 'Acme Corp', slug: 'acme-corp', logo: '', plan: 'business', status: 'active', users: 24, createdAt: '2024-01-15', ownerId: 'u1' },
  { id: 't2', name: 'Globex Inc', slug: 'globex-inc', logo: '', plan: 'professional', status: 'active', users: 12, createdAt: '2024-03-01', ownerId: 'u2' },
  { id: 't3', name: 'Initech', slug: 'initech', logo: '', plan: 'starter', status: 'active', users: 5, createdAt: '2024-04-10', ownerId: 'u3' },
  { id: 't4', name: 'Hooli', slug: 'hooli', logo: '', plan: 'enterprise', status: 'active', users: 150, createdAt: '2023-11-20', ownerId: 'u4' },
  { id: 't5', name: 'Stark Industries', slug: 'stark-industries', logo: '', plan: 'enterprise', status: 'active', users: 89, createdAt: '2023-06-01', ownerId: 'u5' },
  { id: 't6', name: 'Wayne Enterprises', slug: 'wayne-enterprises', logo: '', plan: 'business', status: 'active', users: 45, createdAt: '2024-02-14', ownerId: 'u6' },
]

export const plans: Plan[] = [
  {
    id: 'free', name: 'Free', price: 0, currency: 'USD', interval: 'monthly',
    description: 'Perfect for getting started with basic features.', highlighted: false, cta: 'Get Started',
    features: ['1 Workspace', 'Up to 3 users', 'Basic analytics', '1GB storage', 'Community support'],
  },
  {
    id: 'starter', name: 'Starter', price: 29, currency: 'USD', interval: 'monthly',
    description: 'For small teams getting started with SaaS tools.', highlighted: false, cta: 'Start Trial',
    features: ['3 Workspaces', 'Up to 10 users', 'Advanced analytics', '10GB storage', 'Email support', 'API access'],
  },
  {
    id: 'professional', name: 'Professional', price: 99, currency: 'USD', interval: 'monthly',
    description: 'For growing teams needing powerful tools.', highlighted: true, popular: true, cta: 'Start Trial',
    features: ['10 Workspaces', 'Up to 50 users', 'Real-time analytics', '100GB storage', 'Priority support', 'Full API access', 'Custom integrations', 'Advanced permissions'],
  },
  {
    id: 'business', name: 'Business', price: 249, currency: 'USD', interval: 'monthly',
    description: 'For organizations requiring advanced controls.', highlighted: false, cta: 'Contact Sales',
    features: ['Unlimited Workspaces', 'Up to 200 users', 'Enterprise analytics', '500GB storage', 'Dedicated support', 'API & Webhooks', 'SSO & SAML', 'Audit logs', 'Custom branding'],
  },
  {
    id: 'enterprise', name: 'Enterprise', price: 0, currency: 'USD', interval: 'monthly',
    description: 'Custom solutions for large organizations.', highlighted: false, cta: 'Contact Sales',
    features: ['Everything in Business', 'Unlimited users', 'Custom storage', 'SLA guarantee', '24/7 dedicated support', 'Custom development', 'On-premise option', 'Advanced security', 'White-labeling', 'Dedicated account manager'],
  },
]

export const currentSubscription: Subscription = {
  id: 'sub1',
  tenantId: 't1',
  planId: 'business',
  status: 'active',
  startDate: '2024-01-15',
  endDate: '2025-01-15',
  autoRenew: true,
}

export const invoices: Invoice[] = [
  { id: 'inv1', tenantId: 't1', number: 'INV-2024-001', date: '2024-12-01', dueDate: '2024-12-15', amount: 249, currency: 'USD', status: 'paid', description: 'Business Plan - December 2024', items: [{ id: 'item1', description: 'Business Plan Monthly Subscription', quantity: 1, unitPrice: 249, total: 249 }] },
  { id: 'inv2', tenantId: 't1', number: 'INV-2024-002', date: '2024-11-01', dueDate: '2024-11-15', amount: 249, currency: 'USD', status: 'paid', description: 'Business Plan - November 2024', items: [{ id: 'item1', description: 'Business Plan Monthly Subscription', quantity: 1, unitPrice: 249, total: 249 }] },
  { id: 'inv3', tenantId: 't1', number: 'INV-2024-003', date: '2024-10-01', dueDate: '2024-10-15', amount: 249, currency: 'USD', status: 'paid', description: 'Business Plan - October 2024', items: [{ id: 'item1', description: 'Business Plan Monthly Subscription', quantity: 1, unitPrice: 249, total: 249 }] },
  { id: 'inv4', tenantId: 't1', number: 'INV-2024-004', date: '2024-09-01', dueDate: '2024-09-15', amount: 249, currency: 'USD', status: 'paid', description: 'Business Plan - September 2024', items: [{ id: 'item1', description: 'Business Plan Monthly Subscription', quantity: 1, unitPrice: 249, total: 249 }] },
  { id: 'inv5', tenantId: 't1', number: 'INV-2024-005', date: '2024-08-01', dueDate: '2024-08-15', amount: 249, currency: 'USD', status: 'paid', description: 'Business Plan - August 2024', items: [{ id: 'item1', description: 'Business Plan Monthly Subscription', quantity: 1, unitPrice: 249, total: 249 }] },
  { id: 'inv6', tenantId: 't1', number: 'INV-2024-006', date: '2025-01-01', dueDate: '2025-01-15', amount: 249, currency: 'USD', status: 'unpaid', description: 'Business Plan - January 2025', items: [{ id: 'item1', description: 'Business Plan Monthly Subscription', quantity: 1, unitPrice: 249, total: 249 }] },
]

export const paymentMethods: PaymentMethod[] = [
  { id: 'pm1', type: 'card', last4: '4242', brand: 'Visa', expiryMonth: 12, expiryYear: 2026, isDefault: true },
  { id: 'pm2', type: 'card', last4: '8888', brand: 'Mastercard', expiryMonth: 8, expiryYear: 2025, isDefault: false },
  { id: 'pm3', type: 'paypal', email: 'alex@acmecorp.com', isDefault: false },
]

export const workspaces: Workspace[] = [
  { id: 'w1', name: 'Main Workspace', description: 'Primary workspace for core operations', tenantId: 't1', members: 12, createdAt: '2024-01-15', owner: 'Alex Rivera', modules: ['analytics', 'crm', 'project-management', 'file-storage'] },
  { id: 'w2', name: 'Development', description: 'Engineering and development team workspace', tenantId: 't1', members: 8, createdAt: '2024-02-01', owner: 'Alex Rivera', modules: ['project-management', 'file-storage', 'notification'] },
  { id: 'w3', name: 'Marketing', description: 'Marketing and campaigns workspace', tenantId: 't1', members: 4, createdAt: '2024-03-10', owner: 'Sarah Chen', modules: ['analytics', 'crm', 'marketing', 'notification'] },
]

export const teamMembers: TeamMember[] = [
  { id: 'tm1', userId: 'u1', workspaceId: 'w1', name: 'Alex Rivera', email: 'alex@acmecorp.com', avatar: '', role: 'owner', status: 'active', joinedAt: '2024-01-15' },
  { id: 'tm2', userId: 'u2', workspaceId: 'w1', name: 'Sarah Chen', email: 'sarah@acmecorp.com', avatar: '', role: 'admin', status: 'active', joinedAt: '2024-01-20' },
  { id: 'tm3', userId: 'u3', workspaceId: 'w1', name: 'Marcus Johnson', email: 'marcus@acmecorp.com', avatar: '', role: 'member', status: 'active', joinedAt: '2024-02-01' },
  { id: 'tm4', userId: 'u4', workspaceId: 'w1', name: 'Emily Rodriguez', email: 'emily@acmecorp.com', avatar: '', role: 'member', status: 'active', joinedAt: '2024-02-15' },
  { id: 'tm5', userId: 'u5', workspaceId: 'w1', name: 'David Kim', email: 'david@acmecorp.com', avatar: '', role: 'viewer', status: 'active', joinedAt: '2024-03-01' },
  { id: 'tm6', userId: 'u6', workspaceId: 'w2', name: 'Lisa Park', email: 'lisa@acmecorp.com', avatar: '', role: 'admin', status: 'active', joinedAt: '2024-02-01' },
  { id: 'tm7', userId: 'u7', workspaceId: 'w2', name: 'James Wilson', email: 'james@acmecorp.com', avatar: '', role: 'member', status: 'invited', joinedAt: '2024-04-01' },
]

export const serviceModules: ServiceModule[] = [
  { id: 'mod1', name: 'Analytics', description: 'Advanced business intelligence and data visualization', icon: 'BarChart3', category: 'Data', status: 'active', subscribers: 1240, rating: 4.8, price: 0, isInstalled: true },
  { id: 'mod2', name: 'CRM', description: 'Customer relationship management and sales pipeline', icon: 'Users', category: 'Sales', status: 'active', subscribers: 980, rating: 4.6, price: 29, isInstalled: true },
  { id: 'mod3', name: 'HR Module', description: 'Human resources and employee management', icon: 'UserCheck', category: 'HR', status: 'active', subscribers: 540, rating: 4.5, price: 19, isInstalled: false },
  { id: 'mod4', name: 'Project Management', description: 'Task tracking, sprints, and team collaboration', icon: 'KanbanSquare', category: 'Productivity', status: 'active', subscribers: 2100, rating: 4.7, price: 0, isInstalled: true },
  { id: 'mod5', name: 'Support Center', description: 'Ticket management and customer support system', icon: 'HeadphonesIcon', category: 'Support', status: 'active', subscribers: 670, rating: 4.4, price: 15, isInstalled: false },
  { id: 'mod6', name: 'File Storage', description: 'Secure cloud file storage and sharing', icon: 'Cloud', category: 'Infrastructure', status: 'active', subscribers: 1890, rating: 4.6, price: 9, isInstalled: true },
  { id: 'mod7', name: 'Notifications', description: 'Multi-channel notification and alert system', icon: 'Bell', category: 'Communication', status: 'active', subscribers: 1560, rating: 4.3, price: 0, isInstalled: true },
  { id: 'mod8', name: 'Marketing', description: 'Email campaigns, automation, and lead generation', icon: 'Megaphone', category: 'Marketing', status: 'active', subscribers: 430, rating: 4.2, price: 39, isInstalled: false },
  { id: 'mod9', name: 'Custom Business', description: 'Build and deploy custom business modules', icon: 'Puzzle', category: 'Development', status: 'coming_soon', subscribers: 210, rating: 4.9, price: 0, isInstalled: false },
]

export const marketplaceApps: AppItem[] = [
  { id: 'app1', name: 'Sales Pipeline Pro', description: 'Advanced sales tracking and pipeline management', icon: 'TrendingUp', category: 'Sales', rating: 4.7, subscribers: 3420, price: 49, isInstalled: false, featured: true },
  { id: 'app2', name: 'Team Collab Hub', description: 'Real-time collaboration and document editing', icon: 'FileText', category: 'Productivity', rating: 4.5, subscribers: 2150, price: 19, isInstalled: true, featured: true },
  { id: 'app3', name: 'Data Insights AI', description: 'AI-powered analytics and predictive insights', icon: 'Brain', category: 'AI', rating: 4.9, subscribers: 1890, price: 79, isInstalled: false, featured: true },
  { id: 'app4', name: 'Workflow Automation', description: 'Automate repetitive tasks and workflows', icon: 'Zap', category: 'Automation', rating: 4.6, subscribers: 2780, price: 29, isInstalled: false, featured: false },
  { id: 'app5', name: 'Customer Hub', description: 'Unified customer view and engagement platform', icon: 'HeartHandshake', category: 'CRM', rating: 4.4, subscribers: 1560, price: 39, isInstalled: false, featured: false },
  { id: 'app6', name: 'Report Builder', description: 'Custom report generation and scheduling', icon: 'FileBarChart', category: 'Analytics', rating: 4.3, subscribers: 1230, price: 15, isInstalled: true, featured: false },
]

export const analyticsMetrics: AnalyticsMetric[] = [
  { label: 'Active Users', value: 847, change: 12.5, trend: 'up', icon: 'Users' },
  { label: 'Monthly Revenue', value: 49250, change: 8.3, trend: 'up', icon: 'DollarSign' },
  { label: 'Service Uptime', value: 99.97, change: 0.02, trend: 'up', icon: 'Activity' },
  { label: 'Avg Response Time', value: 145, change: 5.2, trend: 'down', icon: 'Clock' },
]

export const revenueChartData: ChartDataPoint[] = [
  { name: 'Jan', value: 38500, previous: 32000 },
  { name: 'Feb', value: 39200, previous: 33500 },
  { name: 'Mar', value: 41000, previous: 34800 },
  { name: 'Apr', value: 42800, previous: 36200 },
  { name: 'May', value: 44500, previous: 37800 },
  { name: 'Jun', value: 46200, previous: 39100 },
  { name: 'Jul', value: 47800, previous: 40500 },
  { name: 'Aug', value: 48500, previous: 41200 },
  { name: 'Sep', value: 49100, previous: 42000 },
  { name: 'Oct', value: 49800, previous: 43500 },
  { name: 'Nov', value: 49200, previous: 42800 },
  { name: 'Dec', value: 49250, previous: 44500 },
]

export const userGrowthData: ChartDataPoint[] = [
  { name: 'Jan', value: 320, previous: 280 },
  { name: 'Feb', value: 350, previous: 295 },
  { name: 'Mar', value: 410, previous: 310 },
  { name: 'Apr', value: 480, previous: 340 },
  { name: 'May', value: 520, previous: 365 },
  { name: 'Jun', value: 590, previous: 390 },
  { name: 'Jul', value: 640, previous: 420 },
  { name: 'Aug', value: 700, previous: 450 },
  { name: 'Sep', value: 760, previous: 480 },
  { name: 'Oct', value: 800, previous: 510 },
  { name: 'Nov', value: 830, previous: 530 },
  { name: 'Dec', value: 847, previous: 560 },
]

export const moduleUsageData: ChartDataPoint[] = [
  { name: 'Analytics', value: 85 },
  { name: 'CRM', value: 62 },
  { name: 'Project Mgmt', value: 78 },
  { name: 'File Storage', value: 91 },
  { name: 'Notifications', value: 73 },
  { name: 'Marketing', value: 34 },
  { name: 'HR', value: 28 },
]

export const activities: Activity[] = [
  { id: 'a1', user: 'Alex Rivera', action: 'created a new workspace', target: 'Development', timestamp: '2 minutes ago', avatar: '' },
  { id: 'a2', user: 'Sarah Chen', action: 'invited', target: 'James Wilson to Marketing', timestamp: '15 minutes ago', avatar: '' },
  { id: 'a3', user: 'Marcus Johnson', action: 'completed', target: 'Q4 Analytics Report', timestamp: '1 hour ago', avatar: '' },
  { id: 'a4', user: 'Emily Rodriguez', action: 'upgraded plan from', target: 'Professional to Business', timestamp: '3 hours ago', avatar: '' },
  { id: 'a5', user: 'David Kim', action: 'added new integration', target: 'Salesforce Connector', timestamp: '5 hours ago', avatar: '' },
  { id: 'a6', user: 'System', action: 'auto-renewed subscription for', target: 'Acme Corp', timestamp: '1 day ago', avatar: '' },
  { id: 'a7', user: 'Lisa Park', action: 'generated report', target: 'Monthly Usage Summary', timestamp: '1 day ago', avatar: '' },
  { id: 'a8', user: 'Alex Rivera', action: 'modified role for', target: 'Sarah Chen to Admin', timestamp: '2 days ago', avatar: '' },
]

export const notifications: Notification[] = [
  { id: 'n1', title: 'Subscription Renewal', message: 'Your Business plan renews in 15 days', type: 'info', read: false, timestamp: '1 hour ago' },
  { id: 'n2', title: 'Invoice Ready', message: 'Invoice INV-2025-001 is ready for payment', type: 'warning', read: false, timestamp: '3 hours ago' },
  { id: 'n3', title: 'Team Member Joined', message: 'James Wilson has accepted your invitation', type: 'success', read: false, timestamp: '5 hours ago' },
  { id: 'n4', title: 'Storage Limit Warning', message: 'Your workspace has used 85% of storage', type: 'warning', read: true, timestamp: '1 day ago' },
  { id: 'n5', title: 'New Module Available', message: 'Custom Business Module is now in beta', type: 'info', read: true, timestamp: '2 days ago' },
  { id: 'n6', title: 'Payment Successful', message: 'November subscription payment confirmed', type: 'success', read: true, timestamp: '3 days ago' },
  { id: 'n7', title: 'API Key Expiring', message: 'Your primary API key expires in 7 days', type: 'error', read: true, timestamp: '4 days ago' },
]

export const usageReports: UsageReport[] = [
  { id: 'r1', name: 'Monthly Billing Summary', period: 'December 2024', type: 'billing', status: 'completed', createdAt: '2024-12-01' },
  { id: 'r2', name: 'Usage Analytics Report', period: 'Q4 2024', type: 'usage', status: 'completed', createdAt: '2024-12-15' },
  { id: 'r3', name: 'User Growth Overview', period: '2024 Annual', type: 'users', status: 'in_progress', createdAt: '2024-12-20' },
  { id: 'r4', name: 'Performance Metrics', period: 'December 2024', type: 'performance', status: 'pending', createdAt: '2025-01-01' },
  { id: 'r5', name: 'Revenue Analysis', period: 'Q4 2024', type: 'billing', status: 'completed', createdAt: '2024-12-10' },
  { id: 'r6', name: 'Team Activity Report', period: 'December 2024', type: 'users', status: 'completed', createdAt: '2024-12-18' },
]

export const billingSummary: BillingSummary = {
  currentMonth: 49250,
  lastMonth: 48500,
  average: 45200,
  estimated: 51000,
  currency: 'USD',
}

export const systemMetrics = {
  cpu: { usage: 62, cores: 8 },
  memory: { usage: 74, total: 32, unit: 'GB' },
  storage: { usage: 85, total: 500, unit: 'GB' },
  requests: { current: 1240, limit: 5000, period: 'minute' },
  uptime: '99.97%',
  activeConnections: 342,
  responseTime: 145,
  errorRate: 0.02,
}

export const tenantUsageStats = [
  { name: 'Acme Corp', users: 24, storage: 45, apiCalls: 12400, activeModules: 6 },
  { name: 'Globex Inc', users: 12, storage: 28, apiCalls: 8900, activeModules: 4 },
  { name: 'Initech', users: 5, storage: 8, apiCalls: 3200, activeModules: 3 },
  { name: 'Hooli', users: 150, storage: 320, apiCalls: 89000, activeModules: 8 },
  { name: 'Stark Industries', users: 89, storage: 195, apiCalls: 56000, activeModules: 7 },
  { name: 'Wayne Enterprises', users: 45, storage: 110, apiCalls: 34000, activeModules: 5 },
]
