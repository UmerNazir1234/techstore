# Multiple Product Images Feature

## Overview

The admin dashboard now supports uploading **multiple product images** for each product. This allows you to showcase your products from different angles and perspectives.

## Features

✅ **Upload Up to 5 Images Per Product**
- Each product can have up to 5 different images
- First image is automatically marked as the primary image
- Images are stored as data URLs (base64)

✅ **Image Management Interface**
- Grid-based image display (4 columns)
- Drag-and-drop upload support
- Click to add new images
- Hover to delete images with one click
- Primary image badge on first image

✅ **Product Table Integration**
- Image column displays primary product image
- Shows "+X" badge when multiple images exist
- Placeholder when no images uploaded

✅ **Edit Products**
- When editing, all product images load automatically
- Add or remove images easily
- Changes saved to product record

## How to Use

### Adding Multiple Images to a Product

1. **Go to Products Module**
   - Click "Products" in the left sidebar

2. **Click "Add Product" Button**
   - Opens the Add New Product modal

3. **Fill Product Details**
   - Product Name
   - SKU
   - Category
   - Price
   - Quantity
   - Description

4. **Upload Product Images**
   - Click the "Add Image" button in the "Product Images" section
   - Select one or multiple image files from your computer
   - Images appear in a grid layout
   - Up to 5 images can be added

5. **Manage Images**
   - **Add More**: Click the dashed box to add more images
   - **Remove Image**: Hover over image and click the X button
   - **Primary Image**: First image is automatically marked as primary
   - **Image Counter**: Shows "X of 5 images added"

6. **Save Product**
   - Click "Add Product" button
   - Product is saved with all images

### Editing Product Images

1. **Click Edit Button**
   - Find the product in the table
   - Click the edit icon (pencil)

2. **Modify Images**
   - Add new images by clicking "Add Image"
   - Remove images by hovering and clicking X
   - Reorder by removing and re-adding in desired order

3. **Save Changes**
   - Click "Update Product"
   - All image changes are saved

### Viewing Product Images

**In Product Table:**
- Small thumbnail of primary image (10x10 px)
- Badge showing number of additional images (if any)
- Placeholder (—) if no images uploaded

## Technical Implementation

### Files Added

1. **components/multi-image-upload.tsx** (131 lines)
   - Multi-image upload component
   - Image grid display
   - Image management UI
   - Handles file selection and base64 conversion

### Files Modified

1. **lib/store.ts**
   - Added `images?: string[]` to Product interface
   - Support for multiple images array

2. **lib/schemas.ts**
   - Added `images` field to productSchema
   - Validation for image array

3. **app/products/page.tsx**
   - Integrated MultiImageUpload component
   - Added image state management
   - Updated product table with image column
   - Image display in product rows

## Component API

### MultiImageUpload Component

```tsx
interface MultiImageUploadProps {
  images: string[]                        // Array of image data URLs
  onImagesChange: (images: string[]) => void  // Callback when images change
  maxImages?: number                      // Max images allowed (default: 5)
}
```

### Props

- **images** (required): Array of image data URLs currently loaded
- **onImagesChange** (required): Callback function triggered when images are modified
- **maxImages** (optional): Maximum number of images allowed (default: 5)

### Features

- **File Input**: Accept multiple image files
- **Data URL Conversion**: Converts files to base64 data URLs
- **Grid Display**: Shows images in 4-column grid
- **Primary Badge**: First image marked as primary
- **Remove Button**: Hover to delete images
- **Upload Button**: Appears when fewer than maxImages uploaded
- **Counter**: Shows current/max images

## Storage Format

Images are stored as **base64 data URLs** in the Zustand store:

```javascript
{
  id: "product-id",
  name: "Product Name",
  images: [
    "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
    "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
    "data:image/png;base64,iVBORw0KGgoAAAA..."
  ],
  // ... other product fields
}
```

## Limitations & Notes

- **Storage**: Data URLs are stored in browser Zustand store (RAM)
- **Size**: Each image is converted to base64 string (increases memory usage)
- **Persistence**: Data persists during session only
- **Max Size**: No file size limit enforced (browser dependent)
- **Formats**: Supports all image formats (JPEG, PNG, GIF, WebP, etc.)

## Future Enhancements

Potential improvements for production:

1. **Database Integration**
   - Store images in database instead of browser
   - Use Cloudinary for image hosting

2. **File Size Optimization**
   - Compress images before storage
   - Limit file size (e.g., 2MB per image)

3. **Image Reordering**
   - Drag-and-drop to reorder images
   - Custom image positioning

4. **Gallery Preview**
   - Lightbox or carousel viewer
   - Full-size image preview on product page

5. **Image Deletion Confirmation**
   - Confirm before deleting
   - Undo functionality

6. **Batch Operations**
   - Upload multiple products with images
   - Image templates/presets

## Examples

### Adding a Product with 3 Images

1. Click "Add Product"
2. Enter: Name "Blue Shirt", SKU "SHIRT-001", Price $29.99, etc.
3. Click "Add Image" and select:
   - front-view.jpg
   - back-view.jpg
   - side-view.jpg
4. Images appear in grid (3 out of 5)
5. Click "Add Product"
6. Product saved with 3 images

### Viewing in Table

| Image | Name | SKU | Price | Stock | Category | Actions |
|-------|------|-----|-------|-------|----------|---------|
| [IMG] +2 | Blue Shirt | SHIRT-001 | $29.99 | 50 units | Clothing | ✏️ 🗑️ |

First image shows as thumbnail with "+2" badge indicating 2 more images.

## Troubleshooting

### Images Not Uploading

- Check browser console for errors
- Ensure image format is supported
- Try refreshing the page

### Images Disappearing After Page Reload

- This is expected (data stored in RAM, not persisted)
- Save images to database for persistence (future feature)

### Too Many Images Loaded

- Remove some images to free up memory
- Browser may slow down with very large images

## Browser Compatibility

- Works in all modern browsers
- File API support required
- FileReader API for base64 conversion
- Tested on Chrome, Firefox, Safari, Edge

---

**Version**: 1.0
**Last Updated**: 2026-06-21
**Status**: Production Ready
