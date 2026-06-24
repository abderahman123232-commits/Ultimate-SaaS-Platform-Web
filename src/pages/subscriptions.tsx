import { Check, CreditCard, ArrowRight, Star, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/layout/header'
import { plans, currentSubscription } from '@/data/mock-data'
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'

export function SubscriptionsPage() {
  const currentPlan = plans.find((p) => p.id === currentSubscription.planId)!

  return (
    <div>
      <Header title="Subscription Management" subtitle="Manage your plan, billing, and subscription details." />
      <div className="p-4 lg:p-6 space-y-6">
        {/* Current Plan */}
        <Card className="border-primary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-base font-semibold">Current Plan</CardTitle>
              <p className="text-sm text-muted-foreground">Your active subscription details</p>
            </div>
            <Badge className={getStatusColor(currentSubscription.status)}>
              {currentSubscription.status}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-2xl font-bold">{currentPlan.name}</h3>
                  {currentPlan.popular && <Star className="h-4 w-4 fill-amber-500 text-amber-500" />}
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatCurrency(currentPlan.price)}/{currentPlan.interval} &middot; {currentSubscription.autoRenew ? 'Auto-renew' : 'Manual renew'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Started {formatDate(currentSubscription.startDate)} &middot; {currentSubscription.endDate ? `Renewal ${formatDate(currentSubscription.endDate)}` : ''}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">Change Plan</Button>
                <Button>Manage Subscription <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </div>
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span>Billing Cycle Progress</span>
                <span className="text-muted-foreground">23 days remaining</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Plan Comparison */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Compare Plans</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {plans.map((plan) => {
              const isCurrent = plan.id === currentSubscription.planId
              return (
                <Card key={plan.id} className={`relative flex flex-col ${plan.popular ? 'border-primary shadow-lg shadow-primary/10' : ''} ${isCurrent ? 'ring-2 ring-primary' : ''}`}>
                  {plan.popular && !isCurrent && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                        <Star className="h-3 w-3 mr-1 fill-current" /> Popular
                      </span>
                    </div>
                  )}
                  {isCurrent && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center rounded-full bg-emerald-500 px-3 py-1 text-xs font-medium text-white">
                        Current
                      </span>
                    </div>
                  )}
                  <CardContent className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                    <div className="mb-6">
                      {plan.id === 'enterprise' ? (
                        <span className="text-3xl font-bold">Custom</span>
                      ) : plan.price === 0 ? (
                        <span className="text-3xl font-bold">Free</span>
                      ) : (
                        <>
                          <span className="text-3xl font-bold">{formatCurrency(plan.price)}</span>
                          <span className="text-sm text-muted-foreground">/{plan.interval}</span>
                        </>
                      )}
                    </div>
                    <ul className="space-y-2 mb-8 flex-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <Check className={`h-4 w-4 shrink-0 ${isCurrent ? 'text-emerald-500' : plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant={isCurrent ? 'secondary' : plan.popular ? 'default' : 'outline'} className="w-full">
                      {isCurrent ? 'Current Plan' : plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
