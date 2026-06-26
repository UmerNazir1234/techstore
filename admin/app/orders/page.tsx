'use client'

import React, { useState, useEffect } from 'react'
import { Eye, Search, CheckCircle, XCircle, Printer } from 'lucide-react'
import ProtectedLayout from '@/components/protected-layout'
import { ordersAPI } from '@/lib/api'
import { formatMoney } from '@/lib/currency'
import { useSettingsStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import BillViewer from '@/components/bill-viewer'

interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  total: number
}

interface Order {
  _id: string
  id: string
  orderNumber: string
  items: OrderItem[]
  customerName: string
  customerEmail?: string
  customerPhone?: string
  subtotal: number
  tax: number
  total: number
  status: 'pending' | 'processing' | 'completed' | 'shipped' | 'delivered' | 'cancelled'
  paymentMethod: string
  notes?: string
  createdAt: Date | string
  updatedAt: Date | string
}

export default function OrdersPage() {
  const { settings } = useSettingsStore()
  const currency = settings.currency
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [billOrder, setBillOrder] = useState<any | null>(null)
  const [showBill, setShowBill] = useState(false)

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 10000)
    return () => clearInterval(interval)
  }, [])

  const fetchOrders = async () => {
    try {
      const orders = await ordersAPI.getAll(500)
      setOrders(orders)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (orderId: string) => {
    setActionLoading(orderId)
    try {
      const approvedOrder = await ordersAPI.approve(orderId)
      await fetchOrders()
      
      if (approvedOrder) {
        setBillOrder(approvedOrder)
        setShowBill(true)
      }

      if (selectedOrder && (selectedOrder._id === orderId || selectedOrder.id === orderId)) {
        setSelectedOrder({ ...selectedOrder, status: 'completed' })
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to approve order')
    } finally {
      setActionLoading(null)
    }
  }

  const handleReject = async (orderId: string) => {
    if (!confirm('Reject this order? It will not count toward revenue.')) return
    setActionLoading(orderId)
    try {
      await ordersAPI.reject(orderId)
      await fetchOrders()
      if (selectedOrder && (selectedOrder._id === orderId || selectedOrder.id === orderId)) {
        setSelectedOrder({ ...selectedOrder, status: 'cancelled' })
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to reject order')
    } finally {
      setActionLoading(null)
    }
  }

  const getOrderId = (order: Order) => order._id || order.id

  const filteredOrders = orders.filter(
    (order) =>
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerEmail?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <ProtectedLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Orders</h1>
            <p className="text-muted-foreground">Manage customer orders</p>
          </div>
          <Button onClick={fetchOrders}>Refresh</Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search by order number, customer name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-input border border-border rounded-lg pl-10 pr-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Orders Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Order Number
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Customer
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Items
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Total
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Date
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-8 px-6 text-center text-muted-foreground">
                      Loading orders...
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 px-6 text-center text-muted-foreground">
                      No orders found
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order._id || order.id} className="border-b border-border hover:bg-muted/30">
                      <td className="py-4 px-6 text-sm font-medium">{order.orderNumber}</td>
                      <td className="py-4 px-6">
                        <div className="text-sm">
                          <p className="font-medium text-foreground">{order.customerName}</p>
                          <p className="text-xs text-muted-foreground">{order.customerEmail}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm text-muted-foreground">
                        {order.items?.length || 0} item(s)
                      </td>
                      <td className="py-4 px-6 text-sm font-bold text-primary">
                        {formatMoney(order.total || 0, currency)}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-600' :
                          order.status === 'processing' ? 'bg-blue-500/20 text-blue-600' :
                          order.status === 'completed' ? 'bg-green-500/20 text-green-600' :
                          order.status === 'shipped' ? 'bg-purple-500/20 text-purple-600' :
                          order.status === 'delivered' ? 'bg-green-500/20 text-green-600' :
                          order.status === 'cancelled' ? 'bg-red-500/20 text-red-600' :
                          'bg-gray-500/20 text-gray-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          {order.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApprove(getOrderId(order))}
                                disabled={actionLoading === getOrderId(order)}
                                title="Approve order"
                                className="p-2 hover:bg-green-500/20 rounded-lg transition-all text-green-500 disabled:opacity-50"
                              >
                                <CheckCircle size={16} />
                              </button>
                              <button
                                onClick={() => handleReject(getOrderId(order))}
                                disabled={actionLoading === getOrderId(order)}
                                title="Reject order"
                                className="p-2 hover:bg-red-500/20 rounded-lg transition-all text-red-500 disabled:opacity-50"
                              >
                                <XCircle size={16} />
                              </button>
                            </>
                          )}
                          {order.status === 'completed' && (
                            <button
                              onClick={() => {
                                setBillOrder(order)
                                setShowBill(true)
                              }}
                              title="Print Bill"
                              className="p-2 hover:bg-blue-500/20 rounded-lg transition-all text-blue-500"
                            >
                              <Printer size={16} />
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setSelectedOrder(order)
                              setShowDetails(true)
                            }}
                            className="p-2 hover:bg-muted rounded-lg transition-all text-muted-foreground hover:text-foreground"
                          >
                            <Eye size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details Modal */}
        {showDetails && selectedOrder && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-xl border border-border p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Order {selectedOrder.orderNumber}
              </h2>

              {/* Customer Info */}
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Customer Name</p>
                    <p className="text-foreground font-medium">{selectedOrder.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedOrder.status === 'pending' ? 'bg-yellow-500/20 text-yellow-600' :
                      selectedOrder.status === 'processing' ? 'bg-blue-500/20 text-blue-600' :
                      selectedOrder.status === 'completed' ? 'bg-green-500/20 text-green-600' :
                      selectedOrder.status === 'shipped' ? 'bg-purple-500/20 text-purple-600' :
                      selectedOrder.status === 'delivered' ? 'bg-green-500/20 text-green-600' :
                      selectedOrder.status === 'cancelled' ? 'bg-red-500/20 text-red-600' :
                      'bg-gray-500/20 text-gray-600'
                    }`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="text-foreground">{selectedOrder.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Phone</p>
                    <p className="text-foreground">{selectedOrder.customerPhone}</p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Order Items</h3>
                <div className="space-y-2 border border-border rounded-lg p-4">
                  {selectedOrder.items?.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                      <div>
                        <p className="text-foreground font-medium">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-foreground font-medium">{formatMoney(item.total || 0, currency)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-2 mb-6 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <p className="text-muted-foreground">Subtotal:</p>
                  <p className="text-foreground">{formatMoney(selectedOrder.subtotal || 0, currency)}</p>
                </div>
                <div className="flex justify-between text-sm">
                  <p className="text-muted-foreground">Tax:</p>
                  <p className="text-foreground">{formatMoney(selectedOrder.tax || 0, currency)}</p>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <p className="text-foreground">Total:</p>
                  <p className="text-primary">{formatMoney(selectedOrder.total || 0, currency)}</p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-1">Payment Method</p>
                <p className="text-foreground font-medium capitalize">{selectedOrder.paymentMethod}</p>
              </div>

              {/* Notes */}
              {selectedOrder.notes && (
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Notes</p>
                  <p className="text-foreground">{selectedOrder.notes}</p>
                </div>
              )}

              {/* Close Button */}
              <div className="flex gap-3">
                {selectedOrder.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(getOrderId(selectedOrder))}
                      disabled={actionLoading === getOrderId(selectedOrder)}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all disabled:opacity-50"
                    >
                      Approve Order
                    </button>
                    <button
                      onClick={() => handleReject(getOrderId(selectedOrder))}
                      disabled={actionLoading === getOrderId(selectedOrder)}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all disabled:opacity-50"
                    >
                      Reject Order
                    </button>
                  </>
                )}
                {selectedOrder.status === 'completed' && (
                  <button
                    onClick={() => {
                      setBillOrder(selectedOrder)
                      setShowBill(true)
                    }}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                  >
                    Print Bill
                  </button>
                )}
                <button
                  onClick={() => setShowDetails(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bill Viewer Modal */}
        {showBill && billOrder && (
          <BillViewer
            order={billOrder}
            onClose={() => {
              setShowBill(false)
              setBillOrder(null)
            }}
          />
        )}
      </div>
    </ProtectedLayout>
  )
}
