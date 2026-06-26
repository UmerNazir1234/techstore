'use client'

import { useUIStore } from '@/lib/store'
import { useEffect } from 'react'
import ProtectedLayout from '@/components/protected-layout'
import DashboardPage from './dashboard/page'

export default function Home() {
  const { setActiveTab } = useUIStore()

  useEffect(() => {
    setActiveTab('dashboard')
  }, [setActiveTab])

  return (
    <ProtectedLayout>
      <DashboardPage />
    </ProtectedLayout>
  )
}
