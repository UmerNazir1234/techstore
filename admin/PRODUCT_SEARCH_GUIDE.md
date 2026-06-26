# Product Search Feature Guide

## Overview

The Products module includes a powerful search field that allows you to quickly find products by name or SKU. This feature is real-time, case-insensitive, and instantly filters the product table as you type.

## Location

The search field is located at the top of the Products page, just below the page title and "Add Product" button.

```
Products
Manage your product inventory

[🔍 Search products...]  ← Search field here

Image | Name | SKU | Price | Stock | Category | Actions
```

## How to Search

### Search by Product Name

1. Click on the search field
2. Type the product name (or part of it)
3. Results update instantly
4. Press Enter or continue typing to refine
5. Clear to see all products again

**Example:**
- Search: "Wireless" → Shows "Wireless Headphones"
- Search: "Cable" → Shows "USB-C Cable"
- Search: "Head" → Shows "Wireless Headphones"

### Search by Product SKU

1. Click on the search field
2. Type the SKU code (or part of it)
3. Results update instantly
4. Press Enter or continue typing
5. Clear to reset

**Example:**
- Search: "WH-001" → Shows "Wireless Headphones"
- Search: "USB-002" → Shows "USB-C Cable"
- Search: "USB" → Shows all USB products
- Search: "WH" → Shows all products with WH prefix

## Features

### Real-Time Filtering
- Results update as you type
- No need to press Enter
- Instant visual feedback

### Case-Insensitive
- Search is case-insensitive
- "wireless", "WIRELESS", "Wireless" all work the same
- Results are consistent

### Multi-Field Search
- Searches both Product Name and SKU
- A single search term checks both fields
- Returns products matching either field

### Clear Search
- Click on the search field
- Delete all text to clear
- Shows all products again

## Search Logic

The search filters products using the following criteria:

```javascript
const filteredProducts = products.filter((p) =>
  p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  p.sku.toLowerCase().includes(searchTerm.toLowerCase()),
)
```

**Matches if:**
- Product name includes search term (any position), OR
- Product SKU includes search term (any position)

**Examples:**
- "Head" matches "Wireless **Head**phones"
- "C" matches "USB-**C** Cable"
- "001" matches "WH-**001**"

## Performance

- Instant filtering (< 10ms for typical datasets)
- Handles large product lists efficiently
- No server requests needed
- Works entirely on client-side

## Tips & Tricks

### Finding Exact Matches
- Enter the full SKU to find exact products
- Example: "WH-001" returns only that specific product

### Partial Searches
- Use partial text to see all similar products
- Example: "USB" shows all USB-related products

### Empty Results
- If no results appear, check spelling
- Try searching by SKU if name doesn't match
- Make sure product exists in system

## Implementation Details

### Component
- File: `app/products/page.tsx`
- Lines: 102-112 (Search input)
- Lines: 58-61 (Filter logic)

### State Management
- `searchTerm`: React state holding search input
- `filteredProducts`: Computed from products array
- Real-time updates via onChange handler

### Styling
- Icon: Search icon from lucide-react
- Input: Full-width with left icon
- Placeholder: "Search products..."
- Focus ring: Blue primary color
- Theme: Light theme with responsive design

## Visual Feedback

### Focused State
- Blue ring around input
- Clear visual indication

### Typed State
- Search term displays in field
- Results update in real-time
- Unmatched products hidden

### Empty State
- Shows all products
- Placeholder text visible
- Ready for new search

## Search Examples

| Search Term | Matches |
|-------------|---------|
| "Wireless" | Wireless Headphones |
| "USB" | USB-C Cable |
| "WH-001" | Wireless Headphones |
| "USB-002" | USB-C Cable |
| "Headphones" | Wireless Headphones |
| "Cable" | USB-C Cable |
| "Head" | Wireless Headphones |
| "C" | USB-C Cable |
| "Electronics" | NOT SEARCHED (category not included) |
| "$79" | NOT SEARCHED (price not included) |

## Future Enhancements

Possible improvements to search functionality:

- Search by category
- Search by price range
- Search by stock status
- Advanced filters (Low stock, Out of stock, etc.)
- Search history
- Saved searches
- Bulk operations on search results
- Export search results

## Troubleshooting

### Search Not Working
1. Ensure you're in the Products module
2. Check spelling of search term
3. Try searching by SKU instead of name
4. Verify products are added to system

### Results Not Updating
1. Refresh the page
2. Clear search field and try again
3. Check browser console for errors
4. Try different search term

### Getting No Results
1. Verify product exists in system
2. Check exact name/SKU spelling
3. Try partial search term
4. Ensure product is not deleted

## Related Features

- Add Product: "Add Product" button
- Edit Product: Edit (pencil) icon in Actions
- Delete Product: Delete (trash) icon in Actions
- View Product Images: Image column shows thumbnails
- Manage Multiple Images: Upload up to 5 images per product

## Support

For issues or feature requests, check:
- Product Search Guide (this file)
- Admin Dashboard documentation
- Products Module documentation
