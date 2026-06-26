'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Order } from '@/lib/store'
import { generateBillHTML, generateThermalReceipt, printBill } from '@/lib/bill-generator'
import { Download, Printer, X } from 'lucide-react'
import { useSettingsStore } from '@/lib/store'

interface BillViewerProps {
  order: Order
  onClose: () => void
}

export default function BillViewer({ order, onClose }: BillViewerProps) {
  const { settings } = useSettingsStore()
  const [billFormat, setBillFormat] = useState<'invoice' | 'thermal'>('thermal')
  const billRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const billHTML =
    billFormat === 'invoice' ? generateBillHTML(order, settings) : generateThermalReceipt(order, settings)

  const handlePrint = () => {
    try {
      const blob = new Blob([billHTML], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      
      if (iframeRef.current) {
        iframeRef.current.src = url
        iframeRef.current.onload = () => {
          setTimeout(() => {
            iframeRef.current?.contentWindow?.print()
            URL.revokeObjectURL(url)
          }, 250)
        }
      }
    } catch (error) {
      console.error('Print error:', error)
      alert('Failed to print. Please try again.')
    }
  }

  const handleDownloadHTML = () => {
    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/html;charset=utf-8,' + encodeURIComponent(billHTML),
    )
    element.setAttribute('download', `${order.orderNumber}.html`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl border border-border w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="border-b border-border p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Bill - {order.orderNumber}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>

        {/* Format Selection */}
        <div className="border-b border-border p-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm text-foreground font-medium">Bill Format:</label>
            <select
              value={billFormat}
              onChange={(e) => setBillFormat(e.target.value as any)}
              className="bg-input border border-border rounded px-3 py-2 text-sm text-foreground"
            >
              <option value="invoice">Professional Invoice</option>
              <option value="thermal">Thermal Receipt (58mm)</option>
            </select>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all font-medium text-sm"
            >
              <Printer size={16} />
              Print
            </button>
            <button
              onClick={handleDownloadHTML}
              className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all font-medium text-sm"
            >
              <Download size={16} />
              Download HTML
            </button>
          </div>
        </div>

        {/* Bill Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div
            ref={billRef}
            dangerouslySetInnerHTML={{ __html: billHTML }}
            className={billFormat === 'thermal' ? 'flex justify-center' : ''}
          />
        </div>

        {/* Hidden iframe for printing */}
        <iframe
          ref={iframeRef}
          style={{ display: 'none' }}
          title="Bill Print Preview"
        />
      </div>
    </div>
  )
}
