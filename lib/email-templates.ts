type SupperClubWelcomeEmailParams = {
  recipientEmail: string;
  unsubscribeUrl?: string | null;
};

export function buildSupperClubWelcomeEmail(params: SupperClubWelcomeEmailParams) {
  const { recipientEmail, unsubscribeUrl } = params;

  const subject = 'Welcome to the Secret Garden Supper Club';

  const text = [
    `Hi ${recipientEmail},`,
    '',
    'You are officially a member of the Secret Garden Supper Club.',
    '',
    "We're thrilled to have you with us. You'll be first to hear about exclusive events and private dining moments.",
    '',
    'Keep an eye on your inbox for upcoming invitations.',
    '',
    unsubscribeUrl ? `If you would like to unsubscribe at any time, use this link: ${unsubscribeUrl}` : 'If you would like to unsubscribe at any time, reply to this email with "unsubscribe".',
    '',
    'With warmth,',
    'Maria Juanita',
    'Secret Garden Supper Club',
  ].join('\n');

  const unsubscribeHtml = unsubscribeUrl
    ? `<p style="margin:16px 0 0; font-size:13px; color:#5c6a65;">If you would like to unsubscribe at any time, <a href="${unsubscribeUrl}" style="color:#BB6830;">click here</a>.</p>`
    : '<p style="margin:16px 0 0; font-size:13px; color:#5c6a65;">If you would like to unsubscribe at any time, reply to this email with "unsubscribe".</p>';

  const html = `
  <div style="font-family: Arial, sans-serif; background:#f5f2ec; padding:24px; color:#1f2f2a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #d8d1c5;">
      <tr>
        <td style="background:#284139; color:#f8d794; text-align:center; padding:20px 24px; font-size:24px; font-weight:700; letter-spacing:0.3px;">
          Secret Garden Supper Club
        </td>
      </tr>
      <tr>
        <td style="padding:24px; line-height:1.6; font-size:16px; color:#1f2f2a;">
          <p style="margin:0 0 12px;">Hi ${recipientEmail},</p>
          <p style="margin:0 0 12px;">You are officially a member of the Secret Garden Supper Club.</p>
          <p style="margin:0 0 12px;">We're thrilled to have you with us. You'll be first to hear about exclusive events and private dining moments.</p>
          <p style="margin:0;">Keep an eye on your inbox for upcoming invitations.</p>
          ${unsubscribeHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 24px; font-size:14px; color:#4d5b56;">
          <p style="margin:0;">With warmth,<br />Maria Juanita<br />Secret Garden Supper Club</p>
        </td>
      </tr>
    </table>
  </div>
  `;

  return {
    subject,
    text,
    html,
  };
}
