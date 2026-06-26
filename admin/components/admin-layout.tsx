'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  FileText,
  CreditCard,
  Settings,
  Menu,
  X,
  LogOut,
} from 'lucide-react'
import { useUIStore, useAuthStore } from '@/lib/store'
import { Button } from '@/components/ui/button'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { id: 'products', label: 'Products', icon: Package, href: '/products' },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '/orders' },
  { id: 'customers', label: 'Customers', icon: Users, href: '/customers' },
  { id: 'reports', label: 'Reports', icon: FileText, href: '/reports' },
  { id: 'pos', label: 'POS Billing', icon: CreditCard, href: '/pos' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { activeTab } = useUIStore()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <div
        className={`${mobileOpen ? 'absolute left-0 top-0 z-40' : 'hidden'
          } md:flex md:relative md:z-30 w-64 bg-sidebar border-r border-sidebar-border flex-col transition-all duration-300`}
      >
        <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg" />
            <h1 className="font-bold text-lg text-sidebar-foreground">Admin</h1>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden p-1 hover:bg-sidebar-accent rounded"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.id} href={item.href}>
              <button
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${activeTab === item.id
                  ? 'hover:bg-sidebar-accent'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  }`}
                onClick={() => setMobileOpen(false)}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="p-3 bg-sidebar-accent rounded-lg">
            <p className="text-sm text-sidebar-accent-foreground">Pro Version</p>
            <p className="text-xs text-sidebar-accent-foreground/70 mt-1">
              Full admin access enabled
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="bg-card border-b border-border p-4 flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 hover:bg-muted rounded-lg"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-xs font-bold hover:opacity-80 transition-opacity"
              >
                {user?.username?.charAt(0).toUpperCase() || 'A'}
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50">
                  <div className="p-3 border-b border-border">
                    <p className="text-sm font-medium text-foreground">
                      {user?.username || 'Admin'}
                    </p>
                    <p className="text-xs text-muted-foreground">{user?.role || 'admin'}</p>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout()
                      setDropdownOpen(false)
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors text-left"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">{children}</div>
      </div>
    </div>
  )
}
