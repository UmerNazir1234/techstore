# Quick Start: How to Generate Bills

## In 3 Simple Steps

### Step 1: Add Products to Cart
Click on any product in the POS section to add it to your cart. You can adjust quantities and remove items as needed.

### Step 2: Click Checkout
Once you have products in your cart, click the **"Checkout"** button on the right side of the cart.

### Step 3: Complete Purchase
1. Enter the customer name
2. Select payment method (Cash, Card, or Transfer)
3. Click **"Complete"**
4. → **Bill automatically generates and displays!**

---

## Bill Viewer Options

After completing a purchase, the Bill Viewer modal opens with:

### 📄 Bill Format Selector
- **Professional Invoice**: Full-featured invoice with all details (default)
- **Thermal Receipt (58mm)**: Compact format for thermal printers

### 🖨️ Print Button
- Opens your browser's print dialog
- Send to any printer (regular or thermal)
- Can print to PDF using "Save as PDF" option

### 💾 Download HTML Button
- Downloads bill as an HTML file
- Named with invoice number (e.g., `ORD-1781706809321.html`)
- Can be emailed or shared
- Opens in any web browser

### ❌ Close Button
- Closes the bill viewer
- Returns to POS main view

---

## What Information Is Included?

Your bills include:

✅ Invoice number (unique for each order)
✅ Date & time of transaction
✅ Customer name
✅ Shop name, address, phone, email
✅ Complete itemized list of products
✅ Quantity and price per item
✅ Subtotal calculation
✅ Automatic tax calculation
✅ Final total amount
✅ Payment method used

---

## Different Bill Formats

### Professional Invoice
```
┌─────────────────────────┐
│     MY SHOP             │
│  123 Business St, City  │
│ Phone | Email           │
└─────────────────────────┘

INVOICE DETAILS           CUSTOMER INFORMATION
Invoice #: ORD-123        Name: John Doe
Date: 6/17/2026          
Time: 2:33 PM

Product          Qty  Price    Total
─────────────────────────────────
Wireless Headp.   1   $79.99   $79.99

Subtotal:              $79.99
Tax (10%):             $8.00
TOTAL:                 $87.99

Payment: CASH
```

### Thermal Receipt (58mm)
```
        MY SHOP
  123 Business St, City
    +1 (555) 123-4567

Date: 6/17/2026 2:33:29 PM
Receipt #: ORD-1781706809321
Customer: John Doe

Wireless Headphones 1x $79.99 $79.99

Subtotal:         $79.99
Tax:              $8.00
TOTAL:            $87.99
Payment: CASH

    Thank you!
================================
```

---

## Common Tasks

### Print a Bill
1. Complete a purchase (bill opens automatically)
2. Click **"Print"** button
3. Select your printer
4. Click "Print" in dialog

### Save Bill as PDF
1. Complete a purchase
2. Click **"Print"** button
3. Select **"Save as PDF"** from printer dropdown
4. Save to your computer

### Email Bill to Customer
1. Complete a purchase
2. Click **"Download HTML"** button
3. Bill downloads as HTML file
4. Attach to email and send to customer

### Print to Thermal Printer
1. Complete a purchase
2. Select **"Thermal Receipt (58mm)"** from dropdown
3. Click **"Print"** button
4. Select your thermal printer

---

## Customizing Bills

### Change Shop Name/Address/Phone
1. Go to **Settings** module
2. Update shop information
3. All future bills use new information

### Change Tax Rate
1. Go to **Settings** module
2. Update tax rate percentage
3. All future bills use new tax rate

---

## Example Workflow

```
┌─ START POS ─────────────────────────┐
│                                      │
│  1. Click Products                  │
│     ✓ Add Wireless Headphones       │
│     ✓ Add USB-C Cable              │
│                                      │
│  2. Cart shows: 2 items, $92.98 total
│                                      │
│  3. Click CHECKOUT button           │
│                                      │
│  4. Enter customer: "Jane Smith"    │
│     Select payment: "Card"          │
│                                      │
│  5. Click COMPLETE                  │
│                                      │
│  6. BILL APPEARS! 📋                │
│     ✓ View Professional Invoice     │
│     ✓ Switch to Thermal Receipt     │
│     ✓ Print to printer 🖨️           │
│     ✓ Download as HTML 💾           │
│     ✓ Close and new order ❌        │
│                                      │
└──────────────────────────────────────┘
```

---

## Bill Features

✨ **Automatic** - Generated instantly on checkout
🎨 **Professional** - Beautiful, branded invoices
📱 **Responsive** - Works on all devices and printers
📧 **Shareable** - Download and email to customers
🔄 **Flexible** - Switch formats anytime
💾 **Archived** - All bills stored in order history
⚙️ **Customizable** - Tax rate and shop info configurable
🖨️ **Print-Ready** - Optimized for both regular and thermal printers

---

## Need More Details?

See `docs/BILL_GENERATION.md` for comprehensive technical documentation, advanced features, troubleshooting, and future enhancements.

---

**That's it! You're ready to generate professional bills for your e-commerce store! 🚀**
