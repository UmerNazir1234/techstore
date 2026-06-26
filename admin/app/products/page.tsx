'use client'

import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Edit2, Trash2, Search } from 'lucide-react'
import { useProductStore, useSettingsStore } from '@/lib/store'
import { productSchema, type ProductFormData } from '@/lib/schemas'
import ProtectedLayout from '@/components/protected-layout'
import { Button } from '@/components/ui/button'
import MultiImageUpload from '@/components/multi-image-upload'
import { formatMoney } from '@/lib/currency'

const CATEGORIES = ['Electronics', 'Audio', 'Photography', 'Computers', 'Accessories']

export default function ProductsPage() {
  const { products, loading, error, fetchProducts, addProduct, updateProduct, deleteProduct } = useProductStore()
  const { settings, fetchSettings } = useSettingsStore()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Fetch products on mount
  useEffect(() => {
    fetchProducts()
    fetchSettings()
  }, [fetchProducts, fetchSettings])

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  })

  // Populate form when editing product
  useEffect(() => {
    if (editingId && isModalOpen) {
      const product = products.find((p) => p.id === editingId || p._id === editingId)
      if (product) {
        reset({
          name: product.name,
          sku: product.sku,
          price: product.price,
          quantity: product.quantity,
          category: product.category,
          description: product.description,
        })
        setSelectedFiles([])
      }
    } else if (!editingId && isModalOpen) {
      reset({
        name: '',
        sku: '',
        price: 0,
        quantity: 0,
        category: '',
        description: '',
      })
      setSelectedFiles([])
    }
  }, [editingId, isModalOpen, products, reset])

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true)
    setErrorMessage(null)
    try {
      if (editingId) {
        await updateProduct(editingId, data, selectedFiles)
        setEditingId(null)
      } else {
        await addProduct(data as any, selectedFiles)
      }
      reset()
      setSelectedFiles([])
      setIsModalOpen(false)
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Failed to save product'
      console.error('Error saving product:', errorMsg)
      setErrorMessage(errorMsg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id)
      } catch (error) {
        console.error('Error deleting product:', error)
        alert('Failed to delete product')
      }
    }
  }

  return (
    <ProtectedLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Products</h1>
            <p className="text-muted-foreground">Manage your product inventory</p>
          </div>
          <Button
            onClick={() => {
              setEditingId(null)
              setErrorMessage(null)
              setIsModalOpen(true)
            }}
            className="gap-2"
          >
            <Plus size={20} />
            Add Product
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-input border border-border rounded-lg pl-10 pr-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Products Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Image
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Name
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    SKU
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Price
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Stock
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Category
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
                      Loading products...
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 px-6 text-center text-muted-foreground">
                      No products found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product._id || product.id} className="border-b border-border hover:bg-muted/30">
                      <td className="py-4 px-6">
                        {product.images && product.images.length > 0 ? (
                          <div className="flex items-center gap-2">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-10 h-10 rounded-lg object-cover border border-border"
                            />
                            {product.images.length > 1 && (
                              <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                                +{product.images.length - 1}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                            <span className="text-xs">—</span>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6 text-sm font-medium">{product.name}</td>
                      <td className="py-4 px-6 text-sm text-muted-foreground">{product.sku}</td>
                      <td className="py-4 px-6 text-sm font-bold text-primary">
                        {formatMoney(product.price, settings.currency)}
                      </td>
                      <td className="py-4 px-6 text-sm">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            product.quantity > 50
                              ? 'bg-green-500/20 text-green-400'
                              : product.quantity > 20
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {product.quantity} units
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm">{product.category}</td>
                      <td className="py-4 px-6 text-sm">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditingId(product._id || product.id)
                              setErrorMessage(null)
                              setIsModalOpen(true)
                            }}
                            className="p-2 hover:bg-muted rounded-lg transition-all text-muted-foreground hover:text-foreground"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id || product.id || '')}
                            className="p-2 hover:bg-destructive/20 rounded-lg transition-all text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 size={16} />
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

        {/* Add/Edit Product Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-xl border border-border p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-foreground mb-4">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>

              {errorMessage && (
                <div className="mb-4 p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
                  <p className="text-sm text-destructive">{errorMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Product Name
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter product name"
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">SKU</label>
                    <input
                      {...register('sku')}
                      type="text"
                      className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="SKU"
                    />
                    {errors.sku && (
                      <p className="text-sm text-destructive mt-1">{errors.sku.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Category
                    </label>
                    <select
                      {...register('category')}
                      className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a category</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="text-sm text-destructive mt-1">{errors.category.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Price</label>
                    <input
                      {...register('price')}
                      type="number"
                      step="0.01"
                      className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="0.00"
                    />
                    {errors.price && (
                      <p className="text-sm text-destructive mt-1">{errors.price.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Quantity
                    </label>
                    <input
                      {...register('quantity')}
                      type="number"
                      className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="0"
                    />
                    {errors.quantity && (
                      <p className="text-sm text-destructive mt-1">{errors.quantity.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Description
                  </label>
                  <textarea
                    {...register('description')}
                    className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Product description"
                    rows={3}
                  />
                </div>

                <div className="pt-4">
                  <MultiImageUpload
                    onFilesSelected={setSelectedFiles}
                    maxImages={5}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false)
                      setEditingId(null)
                      setSelectedFiles([])
                      setErrorMessage(null)
                      reset()
                    }}
                    className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Saving...' : editingId ? 'Update' : 'Add'} Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ProtectedLayout>
  )
}
