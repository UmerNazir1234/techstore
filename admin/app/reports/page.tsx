'use client'

import React, { useState, useEffect } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Download, FileText, Calendar } from 'lucide-react'
import { useOrderStore, useProductStore, useSettingsStore } from '@/lib/store'
import ProtectedLayout from '@/components/protected-layout'
import { Button } from '@/components/ui/button'
import { formatMoney } from '@/lib/currency'
import * as XLSX from 'xlsx'

export default function ReportsPage() {
  const { orders, fetchOrders } = useOrderStore()
  const { products, fetchProducts } = useProductStore()
  const { settings } = useSettingsStore()
  const currency = settings.currency
  const [dateRange, setDateRange] = useState('all')

  useEffect(() => {
    fetchOrders()
    fetchProducts()
  }, [fetchOrders, fetchProducts])

  const approvedOrders = orders.filter((o) => o.status === 'completed')

  // Generate sales data for chart from approved orders (last 4 weeks)
  const generateSalesData = () => {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4']
    const now = new Date()
    return weeks.map((label, index) => {
      const weekStart = new Date(now)
      weekStart.setDate(weekStart.getDate() - (4 - index) * 7)
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekEnd.getDate() + 7)

      const weekOrders = approvedOrders.filter((o) => {
        const date = new Date(o.createdAt)
        return date >= weekStart && date < weekEnd
      })

      return {
        date: label,
        sales: weekOrders.reduce((sum, o) => sum + o.total, 0),
        orders: weekOrders.length,
      }
    })
  }

  // Generate top products data
  const getTopProducts = () => {
    return products
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5)
      .map((p) => ({
        name: p.name,
        stock: p.quantity,
        value: p.price * p.quantity,
      }))
  }

  // Calculate today's collections (approved orders only)
  const getTodayStats = () => {
    const startOfToday = new Date()
    startOfToday.setHours(0, 0, 0, 0)

    const todayOrders = approvedOrders.filter((o) => {
      const orderDate = new Date(o.createdAt)
      return orderDate >= startOfToday
    })

    return {
      revenue: todayOrders.reduce((sum, o) => sum + o.total, 0),
      count: todayOrders.length,
    }
  }

  const todayStats = getTodayStats()

  // Calculate statistics (approved orders only)
  const stats = {
    totalOrders: approvedOrders.length,
    totalRevenue: approvedOrders.reduce((sum, o) => sum + o.total, 0),
    totalProducts: products.length,
    totalStock: products.reduce((sum, p) => sum + p.quantity, 0),
    avgOrderValue: approvedOrders.length > 0 ? approvedOrders.reduce((sum, o) => sum + o.total, 0) / approvedOrders.length : 0,
  }

  // Export to Excel
  const exportToExcel = () => {
    const orderData = orders.map((o) => ({
      'Order ID': o.orderNumber,
      'Customer Name': o.customerName,
      Email: o.customerEmail || '-',
      'Total Amount': formatMoney(o.total, currency),
      Status: o.status,
      'Payment Method': o.paymentMethod,
      Date: new Date(o.createdAt).toLocaleDateString(),
    }))

    const productData = products.map((p) => ({
      Name: p.name,
      SKU: p.sku,
      Category: p.category,
      Price: formatMoney(p.price, currency),
      Stock: p.quantity,
      'Total Value': formatMoney(p.price * p.quantity, currency),
    }))

    const summaryData = [
      ['Sales Summary Report'],
      ['Generated on', new Date().toLocaleDateString()],
      [],
      ['Total Orders', stats.totalOrders],
      ['Total Revenue', formatMoney(stats.totalRevenue, currency)],
      ['Average Order Value', formatMoney(stats.avgOrderValue, currency)],
      ['Total Products', stats.totalProducts],
      ['Total Stock Value', formatMoney(stats.totalStock * 10, currency)],
    ]

    const wb = XLSX.utils.book_new()
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryData)
    const wsOrders = XLSX.utils.json_to_sheet(orderData)
    const wsProducts = XLSX.utils.json_to_sheet(productData)

    XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary')
    XLSX.utils.book_append_sheet(wb, wsOrders, 'Orders')
    XLSX.utils.book_append_sheet(wb, wsProducts, 'Products')

    XLSX.writeFile(wb, `Sales-Report-${new Date().toISOString().split('T')[0]}.xlsx`)
  }

  // Export to CSV
  const exportToCSV = () => {
    const orderData = orders.map((o) =>
      [
        o.orderNumber,
        o.customerName,
        o.customerEmail || '-',
        formatMoney(o.total, currency),
        o.status,
        new Date(o.createdAt).toLocaleDateString(),
      ].join(','),
    )

    const csv = [
      ['Order ID', 'Customer', 'Email', 'Total', 'Status', 'Date'].join(','),
      ...orderData,
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Orders-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  const salesData = generateSalesData()
  const topProducts = getTopProducts()

  return (
    <ProtectedLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Reports</h1>
            <p className="text-muted-foreground">Analyze your sales and inventory</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={exportToExcel} className="gap-2">
              <Download size={20} />
              Excel
            </Button>
            <Button variant="outline" onClick={exportToCSV} className="gap-2">
              <Download size={20} />
              CSV
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {[
            { label: "Today's Collection", value: formatMoney(todayStats.revenue, currency), color: 'primary' },
            { label: "Today's Orders", value: todayStats.count, color: 'primary' },
            { label: 'Total Orders', value: stats.totalOrders, color: 'primary' },
            { label: 'Total Revenue', value: formatMoney(stats.totalRevenue, currency), color: 'primary' },
            { label: 'Avg Order Value', value: formatMoney(stats.avgOrderValue, currency), color: 'accent' },
            { label: 'Total Products', value: stats.totalProducts, color: 'primary' },
            { label: 'Total Stock', value: stats.totalStock, color: 'accent' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-card rounded-xl p-4 border border-border">
              <p className="text-xs text-muted-foreground mb-2">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar size={20} className="text-muted-foreground" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-input border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Time</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
            </select>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Chart */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Sales Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #262626',
                  }}
                />
                <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Orders Chart */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Orders Per Week</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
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
          </div>
        </div>

        {/* Top Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Top Products by Stock</h2>
            <div className="space-y-3">
              {topProducts.map((product, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.stock} units</p>
                  </div>
                  <p className="font-bold text-primary">{formatMoney(product.value, currency)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Orders by Status */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Orders by Status</h2>
            <div className="space-y-3">
              {[
                { status: 'Completed', count: orders.filter((o) => o.status === 'completed').length, color: 'green' },
                { status: 'Pending', count: orders.filter((o) => o.status === 'pending').length, color: 'yellow' },
                { status: 'Processing', count: orders.filter((o) => o.status === 'processing').length, color: 'blue' },
                { status: 'Cancelled', count: orders.filter((o) => o.status === 'cancelled').length, color: 'red' },
              ].map((item) => (
                <div key={item.status} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-${item.color}-500`} />
                    <span className="font-medium text-foreground">{item.status}</span>
                  </div>
                  <span className="font-bold text-primary">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ProtectedLayout>
  )
}
