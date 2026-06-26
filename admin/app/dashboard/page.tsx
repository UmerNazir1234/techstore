'use client'

import React, { useEffect, useState } from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { ArrowUpRight, ArrowDownRight, TrendingUp, AlertCircle, Package, Clock } from 'lucide-react'
import Link from 'next/link'
import { dashboardAPI, ordersAPI, type DashboardData } from '@/lib/api'
import { formatMoney } from '@/lib/currency'
import { useSettingsStore } from '@/lib/store'

interface StatCardProps {
  title: string
  value: string | number
  change: number
  icon: React.ReactNode
  trend: 'up' | 'down'
}

function StatCard({ title, value, change, trend, icon }: StatCardProps) {
  return (
    <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">{icon}</div>
        {change !== 0 && (
          <div className={`flex items-center gap-1 text-sm ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
            {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>
      <h3 className="text-muted-foreground text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl md:text-xl lg:text-xl font-bold text-foreground">{value}</p>
    </div>
  )
}

export default function DashboardPage() {
  const { settings } = useSettingsStore()
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [actionLoading, setActionLoading] = useState<string | null>(null)

  const loadDashboard = async () => {
    setLoading(true)
    setError(null)
    const result = await dashboardAPI.getStats()
    if (result) {
      setData(result)
    } else {
      setError('Failed to load dashboard data')
    }
    setLoading(false)
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const handleApprove = async (orderId: string) => {
    setActionLoading(orderId)
    try {
      await ordersAPI.approve(orderId)
      await loadDashboard()
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to approve order')
    } finally {
      setActionLoading(null)
    }
  }

  const handleReject = async (orderId: string) => {
    if (!confirm('Reject this order?')) return
    setActionLoading(orderId)
    try {
      await ordersAPI.reject(orderId)
      await loadDashboard()
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to reject order')
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-muted-foreground">{error || 'No data available'}</p>
        <button
          onClick={loadDashboard}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
        >
          Retry
        </button>
      </div>
    )
  }

  const { stats, salesTrend, topProducts, recentOrders, pendingOrdersList = [] } = data
  const currency = data.currency || settings.currency

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Revenue and orders include only approved (completed) orders.
          </p>
        </div>
        <button
          onClick={loadDashboard}
          className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-all"
        >
          Refresh
        </button>
      </div>

      {stats.pendingOrders > 0 && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Clock className="text-yellow-500" size={20} />
            <p className="text-foreground">
              <span className="font-semibold">{stats.pendingOrders}</span> order
              {stats.pendingOrders !== 1 ? 's' : ''} waiting for your approval
            </p>
          </div>
          <Link
            href="/orders"
            className="text-sm px-4 py-2 bg-yellow-500/20 text-yellow-600 rounded-lg hover:bg-yellow-500/30 transition-all"
          >
            Review Orders
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatMoney(stats.totalRevenue, currency)}
          change={stats.revenueChange}
          trend={stats.revenueChange >= 0 ? 'up' : 'down'}
          icon={<TrendingUp size={20} />}
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          change={stats.ordersChange}
          trend={stats.ordersChange >= 0 ? 'up' : 'down'}
          icon={<TrendingUp size={20} />}
        />
        <StatCard
          title="Pending Approval"
          value={stats.pendingOrders}
          change={0}
          trend={stats.pendingOrders > 0 ? 'down' : 'up'}
          icon={<Clock size={20} />}
        />
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          change={0}
          trend="up"
          icon={<Package size={20} />}
        />
        <StatCard
          title="Low Stock Alert"
          value={stats.lowStockCount}
          change={0}
          trend={stats.lowStockCount > 0 ? 'down' : 'up'}
          icon={<AlertCircle size={20} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-xl p-6 border border-border">
          <h2 className="text-lg font-bold text-foreground mb-4">Sales Trend (Last 7 Days)</h2>
          {salesTrend.every((d) => d.sales === 0 && d.orders === 0) ? (
            <p className="text-muted-foreground text-center py-16">No sales data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesTrend}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #262626',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorSales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-card rounded-xl p-6 border border-border">
          <h2 className="text-lg font-bold text-foreground mb-4">Orders (Last 7 Days)</h2>
          {salesTrend.every((d) => d.orders === 0) ? (
            <p className="text-muted-foreground text-center py-16">No orders yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #262626',
                  }}
                />
                <Bar dataKey="orders" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {pendingOrdersList.length > 0 && (
        <div className="bg-card rounded-xl p-6 border border-yellow-500/30">
          <h2 className="text-lg font-bold text-foreground mb-4">Orders Pending Approval</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Order ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingOrdersList.map((order) => {
                  const orderId = String(order._id)
                  return (
                    <tr key={orderId} className="border-b border-border hover:bg-muted/30">
                      <td className="py-3 px-4 text-sm font-medium">{String(order.orderNumber)}</td>
                      <td className="py-3 px-4 text-sm">{String(order.customerName)}</td>
                      <td className="py-3 px-4 text-sm font-bold">{formatMoney(Number(order.total), currency)}</td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApprove(orderId)}
                            disabled={actionLoading === orderId}
                            className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 disabled:opacity-50"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(orderId)}
                            disabled={actionLoading === orderId}
                            className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="text-lg font-bold text-foreground mb-4">Top Products</h2>
        {topProducts.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No product sales yet</p>
        ) : (
          <div className="space-y-3">
            {topProducts.map((product, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{product.name}</p>
                  <p className="text-sm text-muted-foreground">{product.sales} sales</p>
                </div>
                <p className="font-bold text-primary">{formatMoney(Number(product.revenue), currency)}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="text-lg font-bold text-foreground mb-4">Recent Approved Orders</h2>
        {recentOrders.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No orders yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Order ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Customer
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={String(order._id)} className="border-b border-border hover:bg-muted/30">
                    <td className="py-3 px-4 text-sm font-medium">{String(order.orderNumber)}</td>
                    <td className="py-3 px-4 text-sm">{String(order.customerName)}</td>
                    <td className="py-3 px-4 text-sm font-bold">
                      {formatMoney(Number(order.total), currency)}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${order.status === 'completed'
                          ? 'bg-green-500/20 text-green-400'
                          : order.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-blue-500/20 text-blue-400'
                          }`}
                      >
                        {String(order.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
