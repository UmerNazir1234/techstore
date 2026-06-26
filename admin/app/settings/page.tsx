'use client'

import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Save, Upload } from 'lucide-react'
import { useSettingsStore } from '@/lib/store'
import { settingsSchema, type SettingsFormData } from '@/lib/schemas'
import ProtectedLayout from '@/components/protected-layout'
import { Button } from '@/components/ui/button'
import { formatMoney } from '@/lib/currency'

export default function SettingsPage() {
  const { settings, updateSettings, fetchSettings } = useSettingsStore()
  const [saved, setSaved] = useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      ...settings,
      taxRate: settings.taxRate * 100,
      serviceCharges: settings.serviceCharges * 100,
    },
  })

  useEffect(() => {
    fetchSettings()
  }, [fetchSettings])

  useEffect(() => {
    reset({
      ...settings,
      taxRate: settings.taxRate * 100,
      serviceCharges: settings.serviceCharges * 100,
    })
    setLogoPreview(null)
    setLogoFile(null)
  }, [settings, reset])

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      setLogoPreview(URL.createObjectURL(file))
    }
  }

  const onSubmit = async (data: SettingsFormData) => {
    await updateSettings({
      ...data,
      taxRate: Number(data.taxRate) / 100,
      serviceCharges: Number(data.serviceCharges) / 100,
    }, logoFile || undefined)
    setLogoFile(null)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <ProtectedLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Configure your shop and preferences</p>
        </div>

        {/* Success Message */}
        {saved && (
          <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-400">
            Settings saved successfully!
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Shop Information */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Shop Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Shop Name
                </label>
                <input
                  {...register('shopName')}
                  type="text"
                  className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Shop name"
                />
                {errors.shopName && (
                  <p className="text-sm text-destructive mt-1">{errors.shopName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Shop Logo</label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-muted border border-border rounded-lg flex items-center justify-center overflow-hidden">
                    {logoPreview || settings.shopLogo ? (
                      <img
                        src={logoPreview || settings.shopLogo}
                        alt="Shop Logo"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Upload size={24} className="text-muted-foreground" />
                    )}
                  </div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleLogoChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={triggerFileInput}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all"
                  >
                    Upload Logo
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Recommended: 300x300px PNG or JPG
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="shop@example.com"
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Address</label>
                <textarea
                  {...register('address')}
                  className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Shop address"
                  rows={3}
                />
                {errors.address && (
                  <p className="text-sm text-destructive mt-1">{errors.address.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Business Settings */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Business Settings</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Currency
                  </label>
                  <select
                    {...register('currency')}
                    className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="INR">INR (₹)</option>
                    <option value="PKR">PKR (₨)</option>
                    <option value="AUD">AUD (A$)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Tax Rate (%)
                  </label>
                  <input
                    {...register('taxRate')}
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="10"
                  />
                  {errors.taxRate && (
                    <p className="text-sm text-destructive mt-1">{errors.taxRate.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Service Charges (%)
                  </label>
                  <input
                    {...register('serviceCharges')}
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="0"
                  />
                  {errors.serviceCharges && (
                    <p className="text-sm text-destructive mt-1">{errors.serviceCharges.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Service Charges Label
                </label>
                <input
                  {...register('serviceChargesLabel')}
                  type="text"
                  className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Service Charges"
                />
                {errors.serviceChargesLabel && (
                  <p className="text-sm text-destructive mt-1">{errors.serviceChargesLabel.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Invoice Settings */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">Invoice Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Invoice Template
                </label>
                <div className="space-y-2">
                  {['simple', 'detailed', 'compact'].map((template) => (
                    <label key={template} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        {...register('invoiceTemplate')}
                        value={template}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="text-foreground capitalize">{template} Template</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4">
                <h3 className="font-medium text-foreground mb-2">Preview</h3>
                <div className="bg-card rounded p-4 text-xs space-y-1 font-mono">
                  <div>{'>> SHOP NAME'}</div>
                  <div>{'Email | Phone'}</div>
                  <div>{'─'.repeat(40)}</div>
                  <div>{'Invoice #001'}</div>
                  <div>{'Customer: John Doe'}</div>
                  <div>{'─'.repeat(40)}</div>
                  <div>{'Item | Qty | Price | Total'}</div>
                  <div>{'─'.repeat(40)}</div>
                  <div>{`Subtotal: ${formatMoney(100, settings.currency)}`}</div>
                  {settings.taxRate > 0 && (
                    <div>{`Tax: ${formatMoney(100 * settings.taxRate, settings.currency)}`}</div>
                  )}
                  <div>{`Total: ${formatMoney(100 * (1 + settings.taxRate), settings.currency)}`}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button type="submit" className="gap-2">
              <Save size={20} />
              Save Settings
            </Button>
          </div>
        </form>

        {/* System Information */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-lg font-bold text-foreground mb-4">System Information</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-muted-foreground">Version</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-muted-foreground">Last Updated</span>
              <span className="font-medium">{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">License</span>
              <span className="font-medium">Pro License</span>
            </div>
          </div>
        </div>
      </div>
    </ProtectedLayout>
  )
}
