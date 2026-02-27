import { escapeHtml, type InquiryPayload } from '@/lib/validators';

const FB_LINK = 'https://www.facebook.com/kimberly.mua.10';

export function buildOwnerEmailHtml(payload: InquiryPayload, timestamp: string): string {
  const name = escapeHtml(payload.fullName);
  const phone = escapeHtml(payload.phone);
  const email = payload.email ? escapeHtml(payload.email) : 'Not provided';
  const service = escapeHtml(payload.service);
  const quantity = payload.quantity ? escapeHtml(payload.quantity) : 'Not provided';
  const preferredContact = escapeHtml(payload.preferredContact);
  const notes = escapeHtml(payload.notes).replace(/\n/g, '<br />');

  return `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#2f241e;">
      <h2 style="margin:0 0 12px;">New Quote Request - Kimberly's Kreations</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Requested item:</strong> ${service}</p>
      <p><strong>Quantity:</strong> ${quantity}</p>
      <p><strong>Preferred contact:</strong> ${preferredContact}</p>
      <p><strong>Notes:</strong><br />${notes}</p>
      <p><strong>Submitted at:</strong> ${escapeHtml(timestamp)}</p>
      <hr style="margin:20px 0;border:none;border-top:1px solid #e4d7c7;" />
      <p><a href="${FB_LINK}">Facebook page</a></p>
      <p><a href="tel:+19569967581">Call/Text 956-996-7581</a></p>
    </div>
  `;
}

export function buildCustomerConfirmationHtml(name: string): string {
  const safeName = escapeHtml(name);
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#2f241e;">
      <h2 style="margin:0 0 12px;">We received your request - Kimberly's Kreations</h2>
      <p>Hi ${safeName},</p>
      <p>Thanks for reaching out. We received your request and will contact you soon via your preferred method.</p>
      <p>You can also message us on Facebook anytime: <a href="${FB_LINK}">${FB_LINK}</a></p>
      <p>Kimberly's Kreations<br/>McAllen, TX</p>
    </div>
  `;
}
