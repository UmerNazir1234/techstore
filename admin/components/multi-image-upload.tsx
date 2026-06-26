'use client'

import React, { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

interface MultiImageUploadProps {
  onFilesSelected: (files: File[]) => void
  maxImages?: number
}

export default function MultiImageUpload({
  onFilesSelected,
  maxImages = 5,
}: MultiImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    setLoading(true)

    try {
      const newFiles: File[] = []
      const newPreviews: string[] = []

      for (let i = 0; i < files.length; i++) {
        if (selectedFiles.length + newFiles.length >= maxImages) break

        const file = files[i]
        newFiles.push(file)
        newPreviews.push(URL.createObjectURL(file))
      }

      const updatedFiles = [...selectedFiles, ...newFiles]
      setSelectedFiles(updatedFiles)
      setPreviews([...previews, ...newPreviews])
      onFilesSelected(updatedFiles)
    } catch (error) {
      console.error('Error selecting images:', error)
    } finally {
      setLoading(false)
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const removeImage = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    const newPreviews = previews.filter((_, i) => i !== index)
    
    // Cleanup old preview URL
    URL.revokeObjectURL(previews[index])
    
    setSelectedFiles(newFiles)
    setPreviews(newPreviews)
    onFilesSelected(newFiles)
  }

  const canAddMore = selectedFiles.length < maxImages

  React.useEffect(() => {
    return () => {
      previews.forEach(preview => URL.revokeObjectURL(preview))
    }
  }, [])

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-foreground">Product Images</label>

      {/* Image Grid */}
      <div className="grid grid-cols-4 gap-3">
        {previews.map((preview, index) => (
          <div
            key={index}
            className="relative aspect-square rounded-lg overflow-hidden bg-muted border border-border hover:border-primary transition-colors group"
          >
            <img
              src={preview}
              alt={`Product ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
            >
              <X className="text-white" size={20} />
            </button>
            {index === 0 && selectedFiles.length > 0 && (
              <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                Primary
              </div>
            )}
          </div>
        ))}

        {/* Upload Button */}
        {canAddMore && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            className="aspect-square rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-muted transition-colors flex flex-col items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Upload size={20} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground text-center">Add Image</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Counter */}
      <div className="text-xs text-muted-foreground">
        {selectedFiles.length} of {maxImages} images added
      </div>
    </div>
  )
}
