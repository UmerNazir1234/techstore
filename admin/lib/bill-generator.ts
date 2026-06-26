import { Order } from './store'
import { formatMoney, normalizeRate } from './currency'

export interface BillConfig {
  invoiceNumber: string
  billFormat: 'receipt' | 'invoice' | 'thermal'
  includeLogo: boolean
  includeQR: boolean
}

export const generateBillHTML = (order: Order, shopSettings: any): string => {
  const billDate = new Date(order.createdAt).toLocaleDateString()
  const billTime = new Date(order.createdAt).toLocaleTimeString()
  const currency = shopSettings.currency
  const taxRate = normalizeRate(shopSettings.taxRate)
  const showTax = taxRate > 0 && order.tax > 0

  const itemsHTML = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.productName}</td>
      <td style="padding: 8px; text-align: center; border-bottom: 1px solid #ddd;">${item.quantity}</td>
      <td style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">${formatMoney(item.price, currency)}</td>
      <td style="padding: 8px; text-align: right; border-bottom: 1px solid #ddd;">${formatMoney(item.total, currency)}</td>
    </tr>
  `,
    )
    .join('')

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Invoice ${order.orderNumber}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; background: white; color: #333; }
        .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
        .header { text-align: center; margin-bottom: 40px; border-bottom: 3px solid #3b82f6; padding-bottom: 20px; }
        .shop-name { font-size: 28px; font-weight: bold; color: #0f0f0f; margin-bottom: 5px; }
        .shop-info { font-size: 13px; color: #666; line-height: 1.6; }
        .invoice-details { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px; }
        .detail-section { font-size: 13px; }
        .detail-label { font-weight: bold; color: #3b82f6; margin-bottom: 5px; }
        .detail-value { color: #555; line-height: 1.8; }
        .items-table { width: 100%; margin-bottom: 30px; border-collapse: collapse; }
        .items-table th { background: #f3f4f6; padding: 12px; text-align: left; font-weight: bold; border: 1px solid #ddd; }
        .summary { display: flex; justify-content: flex-end; margin-bottom: 30px; }
        .summary-box { width: 300px; }
        .summary-row { display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid #ddd; font-size: 14px; }
        .summary-row.total { font-weight: bold; font-size: 16px; background: #f3f4f6; border-top: 2px solid #3b82f6; padding: 15px; }
        .summary-row span:first-child { color: #666; }
        .summary-row span:last-child { text-align: right; }
        .footer { text-align: center; font-size: 12px; color: #999; border-top: 1px solid #ddd; padding-top: 20px; margin-top: 40px; }
        .payment-method { font-weight: bold; color: #3b82f6; }
        @media print {
          body { background: white; }
          .container { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          ${shopSettings.shopLogo ? `
            <div style="margin-bottom: 15px;">
              <img src="${shopSettings.shopLogo}" alt="Shop Logo" style="max-height: 80px; max-width: 200px; object-fit: contain; display: block; margin: 0 auto;" />
            </div>
          ` : ''}
          <div class="shop-name">${shopSettings.shopName}</div>
          <div class="shop-info">
            ${shopSettings.address}<br>
            ${shopSettings.phone} | ${shopSettings.email}
          </div>
        </div>

        <div class="invoice-details">
          <div class="detail-section">
            <div class="detail-label">INVOICE DETAILS</div>
            <div class="detail-value">
              Invoice #: <strong>${order.orderNumber}</strong><br>
              Date: ${billDate}<br>
              Time: ${billTime}
            </div>
          </div>
          <div class="detail-section">
            <div class="detail-label">CUSTOMER INFORMATION</div>
            <div class="detail-value">
              Name: <strong>${order.customerName}</strong><br>
              ${order.customerEmail ? `Email: ${order.customerEmail}<br>` : ''}
              ${order.customerPhone ? `Phone: ${order.customerPhone}<br>` : ''}
            </div>
          </div>
        </div>

        <table class="items-table">
          <thead>
            <tr>
              <th>Product</th>
              <th style="text-align: center; width: 100px;">Quantity</th>
              <th style="text-align: right; width: 120px;">Price</th>
              <th style="text-align: right; width: 120px;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHTML}
          </tbody>
        </table>

        <div class="summary">
          <div class="summary-box">
            <div class="summary-row">
              <span>Subtotal:</span>
              <span>${formatMoney(order.subtotal, currency)}</span>
            </div>
            ${order.discount > 0 ? `
            <div class="summary-row">
              <span>Discount:</span>
              <span style="color: #10b981;">-${formatMoney(order.discount, currency)}</span>
            </div>
            ` : ''}
            ${showTax ? `
            <div class="summary-row">
              <span>Tax (${(taxRate * 100).toFixed(0)}%):</span>
              <span>${formatMoney(order.tax, currency)}</span>
            </div>
            ` : ''}
            ${order.serviceCharges > 0 ? `
            <div class="summary-row">
              <span>${shopSettings.serviceChargesLabel}:</span>
              <span>${formatMoney(order.serviceCharges, currency)}</span>
            </div>
            ` : ''}
            <div class="summary-row total">
              <span>TOTAL:</span>
              <span>${formatMoney(order.total, currency)}</span>
            </div>
          </div>
        </div>

        <div style="padding: 20px; background: #f9fafb; border-radius: 8px; margin-bottom: 20px;">
          <strong>Payment Method:</strong> <span class="payment-method">${order.paymentMethod.toUpperCase()}</span>
        </div>

        <div class="footer">
          <p>Thank you for your business!</p>
          <p style="margin-top: 10px;">This is an automatically generated invoice. Please keep it safe for your records.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

export const generateThermalReceipt = (order: Order, shopSettings: any): string => {
  const billDate = new Date(order.createdAt).toLocaleDateString()
  const billTime = new Date(order.createdAt).toLocaleTimeString()
  const currency = shopSettings.currency
  const taxRate = normalizeRate(shopSettings.taxRate)
  const showTax = taxRate > 0 && order.tax > 0

  const itemsHTML = order.items
    .map(
      (item) => `
    <div style="display: flex; justify-content: space-between; font-size: 11px; margin: 4px 0; font-family: monospace;">
      <span>${item.productName}</span>
      <span>${item.quantity}x ${formatMoney(item.price, currency)}</span>
      <span>${formatMoney(item.total, currency)}</span>
    </div>
  `,
    )
    .join('')

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <style>
        * { margin: 0; padding: 0; }
        body { font-family: 'Courier New', monospace; font-size: 12px; width: 80mm; margin: 0; padding: 10px; }
        .receipt { text-align: center; }
        .header { margin-bottom: 10px; border-bottom: 1px dashed #000; padding-bottom: 8px; }
        .title { font-weight: bold; font-size: 14px; margin-bottom: 3px; }
        .info { font-size: 10px; line-height: 1.4; }
        .items { margin: 10px 0; border-bottom: 1px dashed #000; padding-bottom: 8px; }
        .summary { margin: 8px 0; padding: 8px 0; border-bottom: 1px dashed #000; }
        .summary-line { display: flex; justify-content: space-between; font-size: 11px; margin: 4px 0; }
        .total-line { font-weight: bold; font-size: 13px; margin: 8px 0; }
        .footer { font-size: 10px; margin-top: 10px; }
      </style>
    </head>
    <body>
      <div class="receipt">
        <div class="header">
          ${shopSettings.shopLogo ? `
            <div style="margin-bottom: 8px;">
              <img src="${shopSettings.shopLogo}" alt="Shop Logo" style="max-height: 50px; max-width: 120px; object-fit: contain; display: block; margin: 0 auto;" />
            </div>
          ` : ''}
          <div class="title">${shopSettings.shopName}</div>
          <div class="info">${shopSettings.address}</div>
          <div class="info">${shopSettings.phone}</div>
        </div>

        <div class="info" style="margin-bottom: 8px;">
          <div>Date: ${billDate} ${billTime}</div>
          <div>Receipt #: ${order.orderNumber}</div>
          <div>Customer: ${order.customerName}</div>
        </div>

        <div class="items">
          ${itemsHTML}
        </div>

        <div class="summary">
          <div class="summary-line">
            <span>Subtotal:</span>
            <span>${formatMoney(order.subtotal, currency)}</span>
          </div>
          ${order.discount > 0 ? `
          <div class="summary-line">
            <span>Discount:</span>
            <span>-${formatMoney(order.discount, currency)}</span>
          </div>
          ` : ''}
          ${showTax ? `
          <div class="summary-line">
            <span>Tax:</span>
            <span>${formatMoney(order.tax, currency)}</span>
          </div>
          ` : ''}
          ${order.serviceCharges > 0 ? `
          <div class="summary-line">
            <span>${shopSettings.serviceChargesLabel}:</span>
            <span>${formatMoney(order.serviceCharges, currency)}</span>
          </div>
          ` : ''}
          <div class="total-line" style="display: flex; justify-content: space-between;">
            <span>TOTAL:</span>
            <span>${formatMoney(order.total, currency)}</span>
          </div>
          <div class="summary-line">
            <span>Payment: ${order.paymentMethod.toUpperCase()}</span>
          </div>
        </div>

        <div class="footer">
          <div>Thank you!</div>
          <div style="margin-top: 8px;">================================</div>
        </div>
      </div>
    </body>
    </html>
  `
}

export const downloadBillAsFile = (
  html: string,
  format: 'pdf' | 'html' | 'csv',
  filename: string,
) => {
  if (format === 'html') {
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(html))
    element.setAttribute('download', `${filename}.html`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  } else if (format === 'pdf') {
    const printWindow = window.open('', '', 'height=900,width=900')
    if (printWindow) {
      printWindow.document.write(html)
      printWindow.document.close()
      setTimeout(() => {
        printWindow.print()
      }, 250)
    }
  }
}

export const printBill = (html: string) => {
  const printWindow = window.open('', '', 'height=900,width=900')
  if (printWindow) {
    printWindow.document.write(html)
    printWindow.document.close()
    setTimeout(() => {
      printWindow.print()
    }, 250)
  }
}
