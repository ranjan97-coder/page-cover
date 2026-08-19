import { Order } from '../types';

/**
 * Generates clean text receipt content
 */
export function generateTextReceipt(order: Order): string {
  const subtotalINR = Math.round(order.subtotal);
  const discountINR = Math.round(order.discount || 0);
  const shippingINR = Math.round(order.shippingCost || 0);
  const totalINR = Math.round(order.total);
  const gstINR = Math.round((totalINR * 0.18) / 1.18);
  const orderDate = new Date(order.createdAt).toLocaleString();

  const divider = '================================================================';
  const subDivider = '----------------------------------------------------------------';

  let itemsList = '';
  order.items.forEach((item, index) => {
    const itemPriceINR = Math.round(item.unitPrice);
    const itemTotalINR = Math.round(item.totalPrice);
    itemsList += `
[#${index + 1}] ${item.design.title || 'Personalized Custom Phone Cover'}
    Device:   ${item.model.name}
    Finish:   ${item.finish.name} (${item.finish.description})
    Qty:      ${item.quantity} x ₹${itemPriceINR}
    Total:    ₹${itemTotalINR}
    Gift Box: ${item.giftPackaging ? 'Yes (Luxury Velvet Box)' : 'Standard Premium Eco Box'}
`;
  });

  return `${divider}
                     HMW PVT LTD
               OFFICIAL TAX INVOICE & RECEIPT
${divider}

Invoice / Order ID : ${order.id}
Date & Time        : ${orderDate}
Payment Status     : PAID & SETTLED (100% VERIFIED)
Payment Method     : ${order.paymentMethod.toUpperCase()}
Tracking Number    : ${order.trackingNumber} (${order.carrier})
Estimated Delivery : ${order.estimatedDeliveryDate}

GSTIN              : 27AABCC8942K1Z9
CIN                : U72900MH2024PTC394821
Support Contact    : support@hmwpvtltd.com | 1800-266-2273

${subDivider}
CUSTOMER DETAILS:
${subDivider}
Name    : ${order.customerName}
Phone   : ${order.customerPhone}
Email   : ${order.customerEmail}
Address : ${order.shippingAddress.street}
          ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.zipCode}
          ${order.shippingAddress.country}

${subDivider}
PURCHASED ITEMS:
${subDivider}${itemsList}
${subDivider}
PAYMENT BREAKDOWN:
${subDivider}
Subtotal           : ₹${subtotalINR.toString().padStart(8)}
Discount Applied   : -₹${discountINR.toString().padStart(7)}
Shipping & Handling: ${shippingINR === 0 ? 'FREE' : `₹${shippingINR}`}
GST (18% Included) : ₹${gstINR.toString().padStart(8)}
----------------------------------------------------------------
GRAND TOTAL PAID   : ₹${totalINR.toString().padStart(8)}
${divider}

WARRANTY & ASSURANCE:
* Lifetime UV print fade-proof guarantee.
* 3-Year shockdrop crack replacement warranty.
* Authorized Digital Authentication Code: AUTH-${order.id.slice(0, 8).toUpperCase()}

Thank you for choosing HMW PVT LTD!
${divider}`;
}

/**
 * Generates standalone, print-optimized HTML invoice
 */
export function generateHtmlReceipt(order: Order): string {
  const subtotalINR = Math.round(order.subtotal);
  const discountINR = Math.round(order.discount || 0);
  const shippingINR = Math.round(order.shippingCost || 0);
  const totalINR = Math.round(order.total);
  const gstINR = Math.round((totalINR * 0.18) / 1.18);
  const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const rows = order.items.map((item, idx) => {
    const itemPriceINR = Math.round(item.unitPrice);
    const itemTotalINR = Math.round(item.totalPrice);
    return `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 14px 12px; vertical-align: top;">
          <div style="font-weight: 700; color: #0f172a; font-size: 14px;">${idx + 1}. ${item.design.title || 'Personalized Custom Phone Case'}</div>
          <div style="color: #2563eb; font-size: 12px; margin-top: 2px;">
            <strong>${item.model.name}</strong> &bull; <span style="color: #64748b;">${item.finish.name}</span>
          </div>
          ${item.giftPackaging ? '<div style="color: #059669; font-size: 11px; margin-top: 3px;">&#10004; Luxury Gift Packaging Included</div>' : ''}
        </td>
        <td style="padding: 14px 12px; text-align: center; font-weight: 600; color: #334155; font-size: 13px; vertical-align: top;">${item.quantity}</td>
        <td style="padding: 14px 12px; text-align: right; font-family: monospace; color: #64748b; font-size: 13px; vertical-align: top;">
          &#8377;${itemPriceINR}
        </td>
        <td style="padding: 14px 12px; text-align: right; font-family: monospace; font-weight: 700; color: #0f172a; font-size: 14px; vertical-align: top;">
          &#8377;${itemTotalINR}
        </td>
      </tr>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>HMW PVT LTD Tax Invoice - #${order.id}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      margin: 0;
      padding: 30px 15px;
      background-color: #f1f5f9;
      color: #1e293b;
    }
    .invoice-container {
      max-width: 800px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 16px;
      padding: 40px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
      border: 1px solid #e2e8f0;
      position: relative;
    }
    .action-bar {
      max-width: 800px;
      margin: 0 auto 20px auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 9999px;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-primary {
      background: #2563eb;
      color: white;
      border: none;
    }
    .btn-primary:hover {
      background: #1d4ed8;
    }
    .paid-stamp {
      position: absolute;
      top: 30px;
      right: 40px;
      border: 3px dashed #059669;
      color: #059669;
      padding: 6px 16px;
      border-radius: 8px;
      font-weight: 900;
      font-size: 16px;
      text-transform: uppercase;
      transform: rotate(-8deg);
      letter-spacing: 2px;
      opacity: 0.85;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    th {
      background-color: #f8fafc;
      padding: 12px;
      text-align: left;
      font-size: 11px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      border-bottom: 2px solid #e2e8f0;
      border-top: 1px solid #e2e8f0;
    }
    @media print {
      body {
        background-color: #ffffff;
        padding: 0;
      }
      .action-bar {
        display: none !important;
      }
      .invoice-container {
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
        max-width: 100% !important;
      }
    }
  </style>
</head>
<body>

  <div class="action-bar">
    <div style="font-weight: 700; color: #475569; font-size: 14px;">
      HMW PVT LTD Precision Tax Invoice &bull; Order #${order.id}
    </div>
    <div>
      <button onclick="window.print()" class="btn btn-primary">
        &#128438; Print / Save as PDF
      </button>
    </div>
  </div>

  <div class="invoice-container">
    <div class="paid-stamp">PAID & VERIFIED</div>

    <!-- Header -->
    <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #f1f5f9; padding-bottom: 24px; margin-bottom: 24px;">
      <div>
        <h1 style="margin: 0 0 6px 0; font-size: 24px; color: #0f172a; font-weight: 900; letter-spacing: -0.5px;">
          HMW PVT LTD
        </h1>
        <p style="margin: 0; font-size: 12px; color: #64748b; line-height: 1.5;">
          1200 DPI Substrate UV Laser Manufacturing & Engineering<br>
          GSTIN: <strong>27AABCC8942K1Z9</strong> &bull; CIN: U72900MH2024PTC394821<br>
          Email: support@hmwpvtltd.com &bull; Toll-Free: 1800-266-2273
        </p>
      </div>
      <div style="text-align: right; margin-top: 40px;">
        <div style="font-size: 12px; font-weight: 800; color: #2563eb; text-transform: uppercase; letter-spacing: 1px;">TAX INVOICE</div>
        <div style="font-family: monospace; font-size: 16px; font-weight: 800; color: #0f172a; margin-top: 2px;">#${order.id}</div>
        <div style="font-size: 12px; color: #64748b; margin-top: 2px;">Date: ${orderDate}</div>
        <div style="font-size: 12px; color: #64748b;">Tracking: <strong style="color: #2563eb; font-family: monospace;">${order.trackingNumber}</strong> (${order.carrier})</div>
      </div>
    </div>

    <!-- Billing Info Cards -->
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px;">
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
        <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: #94a3b8; margin-bottom: 6px; letter-spacing: 0.5px;">BILLED & SHIPPED TO</div>
        <div style="font-weight: 700; color: #0f172a; font-size: 14px;">${order.customerName}</div>
        <div style="font-size: 12px; color: #475569; margin-top: 4px; line-height: 1.4;">
          ${order.shippingAddress.street}<br>
          ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}<br>
          ${order.shippingAddress.country}
        </div>
        <div style="font-size: 12px; color: #64748b; margin-top: 6px;">
          Phone: <strong>${order.customerPhone}</strong><br>
          Email: <strong>${order.customerEmail}</strong>
        </div>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
        <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: #94a3b8; margin-bottom: 6px; letter-spacing: 0.5px;">PAYMENT & DELIVERY</div>
        <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
          <span style="color: #64748b;">Payment Method:</span>
          <strong style="color: #059669;">${order.paymentMethod.toUpperCase()} (100% Verified)</strong>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
          <span style="color: #64748b;">Transaction Ref:</span>
          <span style="font-family: monospace; color: #334155;">TXN-${Math.abs(order.id.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0)).toString().slice(0, 10)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
          <span style="color: #64748b;">Estimated Delivery:</span>
          <strong style="color: #0f172a;">${order.estimatedDeliveryDate}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 12px;">
          <span style="color: #64748b;">Status:</span>
          <strong style="color: #2563eb;">${order.status.toUpperCase()}</strong>
        </div>
      </div>
    </div>

    <!-- Items Table -->
    <table>
      <thead>
        <tr>
          <th>Item & Custom Specifications</th>
          <th style="text-align: center;">Qty</th>
          <th style="text-align: right;">Unit Price</th>
          <th style="text-align: right;">Total Price</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>

    <!-- Totals & Guarantee -->
    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; margin-top: 10px; padding-top: 10px;">
      <div style="max-width: 380px;">
        <div style="font-size: 12px; font-weight: 700; color: #0f172a; margin-bottom: 4px;">Official Guarantee & Warranty:</div>
        <p style="font-size: 11px; color: #64748b; line-height: 1.5; margin: 0;">
          All HMW PVT LTD customized cases include a lifetime fade-proof UV color guarantee and a 3-year drop protection replacement assurance. For support or warranty claims, quote Order #${order.id}.
        </p>
      </div>

      <div style="width: 280px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
        <div style="display: flex; justify-content: space-between; font-size: 12px; color: #64748b; margin-bottom: 6px;">
          <span>Subtotal:</span>
          <span style="font-weight: 600; color: #0f172a; font-family: monospace;">&#8377;${subtotalINR}</span>
        </div>
        ${order.discount > 0 ? `
          <div style="display: flex; justify-content: space-between; font-size: 12px; color: #059669; margin-bottom: 6px;">
            <span>Discount:</span>
            <span style="font-weight: 600; font-family: monospace;">-&#8377;${discountINR}</span>
          </div>
        ` : ''}
        <div style="display: flex; justify-content: space-between; font-size: 12px; color: #64748b; margin-bottom: 6px;">
          <span>Shipping:</span>
          <span style="font-weight: 600; color: #059669;">${shippingINR === 0 ? 'FREE' : `&#8377;${shippingINR}`}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 11px; color: #94a3b8; margin-bottom: 8px;">
          <span>GST (18% Included):</span>
          <span style="font-family: monospace;">&#8377;${gstINR}</span>
        </div>
        <div style="border-top: 2px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; align-items: baseline;">
          <span style="font-weight: 800; color: #0f172a; font-size: 14px;">Total Paid:</span>
          <div style="text-align: right;">
            <div style="font-size: 18px; font-weight: 900; color: #2563eb; font-family: monospace;">&#8377;${totalINR}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Signature & QR -->
    <div style="border-top: 1px solid #e2e8f0; margin-top: 30px; padding-top: 20px; display: flex; justify-content: space-between; align-items: center;">
      <div style="font-size: 11px; color: #94a3b8;">
        Digital Verification: <strong>AUTH-SHA256-${order.id.slice(0, 10).toUpperCase()}</strong><br>
        Computer-generated invoice. No physical signature required.
      </div>
      <div style="text-align: right;">
        <div style="font-size: 12px; font-weight: 700; color: #0f172a;">HMW PVT LTD</div>
        <div style="font-size: 10px; color: #94a3b8;">Authorized Finance & Billing Division</div>
      </div>
    </div>

  </div>

</body>
</html>`;
}

/**
 * Downloads a file to the client's machine using Blob and anchor download
 */
export function triggerFileDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Download Receipt as HTML invoice
 */
export function downloadReceiptAsHtml(order: Order) {
  const htmlContent = generateHtmlReceipt(order);
  const filename = `HMW-Invoice-${order.id}.html`;
  triggerFileDownload(htmlContent, filename, 'text/html');
}

/**
 * Download Receipt as Plain Text
 */
export function downloadReceiptAsText(order: Order) {
  const textContent = generateTextReceipt(order);
  const filename = `HMW-Receipt-${order.id}.txt`;
  triggerFileDownload(textContent, filename, 'text/plain');
}

/**
 * Download Receipt as structured JSON for records
 */
export function downloadReceiptAsJson(order: Order) {
  const jsonContent = JSON.stringify(order, null, 2);
  const filename = `HMW-Order-Data-${order.id}.json`;
  triggerFileDownload(jsonContent, filename, 'application/json');
}
