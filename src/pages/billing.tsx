import { Download, FileText, CreditCard, Plus, Check, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Header } from '@/components/layout/header'
import { StatsCard } from '@/components/shared/stats-card'
import { invoices, paymentMethods, billingSummary } from '@/data/mock-data'
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils'
import { DollarSign, Receipt, TrendingUp, Banknote } from 'lucide-react'

export function BillingPage() {
  return (
    <div>
      <Header title="Billing & Invoices" subtitle="Manage your billing, invoices, and payment methods." />
      <div className="p-4 lg:p-6 space-y-6">
        {/* Billing Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard label="Current Month" value={formatCurrency(billingSummary.currentMonth)} icon={DollarSign} variant="default" />
          <StatsCard label="Last Month" value={formatCurrency(billingSummary.lastMonth)} icon={Receipt} variant="success" />
          <StatsCard label="Monthly Average" value={formatCurrency(billingSummary.average)} icon={TrendingUp} variant="warning" />
          <StatsCard label="Estimated Next" value={formatCurrency(billingSummary.estimated)} icon={Banknote} variant="danger" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Payment Methods */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">Payment Methods</CardTitle>
              <Button variant="outline" size="sm"><Plus className="h-3.5 w-3.5 mr-1" /> Add</Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {paymentMethods.map((pm) => (
                <div key={pm.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <CreditCard className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {pm.type === 'card' ? `${pm.brand} •••• ${pm.last4}` : pm.email}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {pm.type === 'card' ? `Expires ${pm.expiryMonth}/${pm.expiryYear}` : 'PayPal'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {pm.isDefault && <Badge variant="secondary" className="text-[10px]">Default</Badge>}
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Trash2 className="h-3.5 w-3.5 text-muted-foreground" /></Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Invoices */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">Invoice History</CardTitle>
              <Button variant="outline" size="sm"><Download className="h-3.5 w-3.5 mr-1" /> Export</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{inv.number}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{formatDate(inv.date)}</TableCell>
                      <TableCell className="text-sm font-medium">{formatCurrency(inv.amount)}</TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(inv.status)} text-[10px] capitalize`}>{inv.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
