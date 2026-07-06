import { Resend } from 'resend';

let cachedClient: Resend | undefined;

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured.');
  }

  if (!cachedClient) {
    cachedClient = new Resend(apiKey);
  }

  return cachedClient;
}

export function getResendFromEmail() {
  return process.env.RESEND_FROM_EMAIL ?? 'Secret Garden Supper Club <onboarding@resend.dev>';
}

export function getResendAudienceId() {
  return process.env.RESEND_AUDIENCE_ID ?? null;
}

export function getResendWelcomeTemplateId() {
  return process.env.RESEND_SUPPER_CLUB_TEMPLATE_ID ?? null;
}
