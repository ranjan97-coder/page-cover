import { Order } from '../types';

export interface SentEmail {
  id: string;
  orderId: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  sentAt: string;
  status: 'delivered' | 'opened' | 'pending';
  htmlContent: string;
  textContent: string;
}

export function generateOrderConfirmationEmail(order: Order): SentEmail {
  const totalINR = Math.round(order.total);
  const subtotalINR = Math.round(order.subtotal);
  const discountINR = Math.round((order.discount || 0));
  const shippingINR = Math.round((order.shippingCost || 0));

  const subject = `🎉 Order Confirmed! HMW PVT LTD #${order.id} (₹${totalINR})`;

  const textContent = `
========================================
HMW PVT LTD - ORDER CONFIRMATION
========================================

Hi ${order.customerName},

Thank you for your custom order! We have securely received your design and queued it for high-precision 1200 DPI UV printing.

ORDER SUMMARY:
----------------------------------------
Order ID: ${order.id}
Date: ${new Date(order.createdAt).toLocaleDateString()} ${new Date(order.createdAt).toLocaleTimeString()}
Carrier Tracking: ${order.trackingNumber} (${order.carrier})
Estimated Delivery: ${order.estimatedDeliveryDate}

ITEMS ORDERED:
${order.items.map(item => `- ${item.quantity}x ${item.design.title || 'Personalized Case'} for ${item.model.name} (${item.finish.name}) - ₹${Math.round(item.totalPrice)}`).join('\n')}

FINANCIAL BREAKDOWN:
----------------------------------------
Subtotal: ₹${subtotalINR}
Discount: -₹${discountINR}
Shipping: ${shippingINR === 0 ? 'FREE' : `₹${shippingINR}`}
Total Paid: ₹${totalINR}
Payment Method: ${order.paymentMethod.toUpperCase()} (Verified)

DELIVERY ADDRESS:
----------------------------------------
${order.customerName}
${order.shippingAddress.street}
${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}
${order.shippingAddress.country}
Phone: ${order.customerPhone}

Need help or want to track live manufacturing?
Support Email: support@hmwpvtltd.com

Thank you for crafting with HMW PVT LTD!
========================================
  `.trim();

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0b0f19; color: #f3f4f6; border-radius: 16px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="background: linear-gradient(135deg, #1d4ed8, #4338ca, #6d28d9); padding: 32px 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 900; color: #ffffff; letter-spacing: -0.5px;">HMW PVT LTD</h1>
        <p style="margin: 6px 0 0 0; font-size: 14px; color: #bfdbfe;">Custom Phone Case Manufacturing Confirmation</p>
      </div>

      <div style="padding: 28px 24px;">
        <div style="background-color: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 18px; margin-bottom: 24px; text-align: center;">
          <span style="display: inline-block; background-color: rgba(16, 185, 129, 0.2); color: #34d399; font-weight: bold; font-size: 11px; padding: 4px 12px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 8px;">Order Confirmed & Payment Verified</span>
          <h2 style="margin: 4px 0; font-size: 20px; color: #ffffff;">Thank you, ${order.customerName}!</h2>
          <p style="margin: 4px 0 0; font-size: 13px; color: #9ca3af;">Order ID: <strong style="color: #60a5fa; font-family: monospace;">${order.id}</strong></p>
        </div>

        <h3 style="font-size: 14px; text-transform: uppercase; color: #9ca3af; letter-spacing: 0.5px; margin-bottom: 12px;">Delivery & Tracking Details</h3>
        <div style="background-color: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 16px; margin-bottom: 24px; font-size: 13px; line-height: 1.6;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
            <span style="color: #9ca3af;">Tracking Number:</span>
            <span style="color: #93c5fd; font-family: monospace; font-weight: bold;">${order.trackingNumber} (${order.carrier})</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
            <span style="color: #9ca3af;">Estimated Delivery:</span>
            <span style="color: #ffffff; font-weight: bold;">${order.estimatedDeliveryDate}</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #9ca3af;">Ship to:</span>
            <span style="color: #e5e7eb; text-align: right;">${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}</span>
          </div>
        </div>

        <h3 style="font-size: 14px; text-transform: uppercase; color: #9ca3af; letter-spacing: 0.5px; margin-bottom: 12px;">Your Custom Items</h3>
        <div style="background-color: #111827; border: 1px solid #1f2937; border-radius: 12px; overflow: hidden; margin-bottom: 24px;">
          ${order.items.map(item => `
            <div style="padding: 14px 16px; border-bottom: 1px solid #1f2937; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <strong style="color: #ffffff; font-size: 14px; display: block;">${item.design.title || 'Personalized Custom Case'}</strong>
                <span style="color: #60a5fa; font-size: 12px;">${item.model.name} • ${item.finish.name}</span>
                <span style="color: #9ca3af; font-size: 12px; display: block;">Qty: ${item.quantity}</span>
              </div>
              <div style="text-align: right;">
                <span style="color: #34d399; font-weight: bold; font-family: monospace; font-size: 14px; display: block;">₹${Math.round(item.totalPrice)}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="background-color: #111827; border: 1px solid #1f2937; border-radius: 12px; padding: 16px; margin-bottom: 24px; font-size: 13px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px; color: #9ca3af;">
            <span>Subtotal:</span>
            <span style="color: #ffffff;">₹${subtotalINR}</span>
          </div>
          ${order.discount > 0 ? `
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px; color: #34d399;">
              <span>Coupon Discount:</span>
              <span>-₹${discountINR}</span>
            </div>
          ` : ''}
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px; color: #9ca3af;">
            <span>Shipping:</span>
            <span style="color: #34d399;">${shippingINR === 0 ? 'FREE' : `₹${shippingINR}`}</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px solid #1f2937; font-weight: bold; font-size: 16px; color: #ffffff;">
            <span>Total Paid:</span>
            <span style="color: #34d399;">₹${totalINR}</span>
          </div>
        </div>

        <div style="text-align: center; padding-top: 12px;">
          <p style="font-size: 12px; color: #6b7280; margin: 0 0 12px 0;">Have any questions or need custom modifications? Contact us at support@hmwpvtltd.com</p>
          <p style="font-size: 11px; color: #4b5563; margin: 0;">HMW PVT LTD • 100% Quality & Drop Protection Guaranteed</p>
        </div>
      </div>
    </div>
  `;

  return {
    id: `email-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    orderId: order.id,
    recipientEmail: order.customerEmail,
    recipientName: order.customerName,
    subject,
    sentAt: new Date().toISOString(),
    status: 'delivered',
    htmlContent,
    textContent
  };
}

export function sendOrderConfirmationEmail(order: Order): SentEmail {
  const email = generateOrderConfirmationEmail(order);

  // Save to persistent storage
  try {
    const existing = localStorage.getItem('covercraft_sent_emails');
    const list: SentEmail[] = existing ? JSON.parse(existing) : [];
    list.unshift(email);
    localStorage.setItem('covercraft_sent_emails', JSON.stringify(list.slice(0, 50)));
  } catch (e) {
    console.error('Failed to save sent email', e);
  }

  return email;
}

export function getSentEmailsForOrder(orderId: string): SentEmail[] {
  try {
    const existing = localStorage.getItem('covercraft_sent_emails');
    if (existing) {
      const list: SentEmail[] = JSON.parse(existing);
      return list.filter(e => e.orderId === orderId);
    }
  } catch (e) {}
  return [];
}
