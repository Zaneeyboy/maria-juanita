import { NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { buildSupperClubWelcomeEmail } from '@/lib/email-templates';
import { getFirestoreAdmin } from '@/lib/firebase-admin';
import { getResendAudienceId, getResendClient, getResendFromEmail, getResendWelcomeTemplateId } from '@/lib/resend';
import type { SupperClubMemberRecord } from '@/types/member';

export const runtime = 'nodejs';

type SignupRequestBody = {
  email?: unknown;
  consent?: unknown;
};

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function toMemberDocId(email: string) {
  return encodeURIComponent(email);
}

function isExistingContactError(message: string) {
  return /already exists|contact already exists/i.test(message);
}

export async function POST(request: Request) {
  let body: SignupRequestBody;

  try {
    body = (await request.json()) as SignupRequestBody;
  } catch {
    return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 });
  }

  const rawEmail = typeof body.email === 'string' ? body.email : '';
  const email = normalizeEmail(rawEmail);
  const consent = body.consent === true;

  if (!isValidEmail(email)) {
    return NextResponse.json({ message: 'Please enter a valid email address.' }, { status: 400 });
  }

  if (!consent) {
    return NextResponse.json({ message: 'Please confirm membership consent to continue.' }, { status: 400 });
  }

  try {
    const db = getFirestoreAdmin();
    const memberRef = db.collection('supperClubMembers').doc(toMemberDocId(email));
    const existingMember = await memberRef.get();

    if (existingMember.exists) {
      return NextResponse.json(
        {
          message: 'You are already a member of the Secret Garden Supper Club.',
          alreadyMember: true,
        },
        { status: 200 },
      );
    }

    const nowIso = new Date().toISOString();

    const memberRecord: SupperClubMemberRecord = {
      email,
      consent: true,
      status: 'active',
      source: 'website',
      joinedAt: nowIso,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    await memberRef.set(memberRecord);

    const warnings: string[] = [];

    try {
      const resend = getResendClient();
      const audienceId = getResendAudienceId();

      if (audienceId) {
        const contactResult = await resend.contacts.create({
          audienceId,
          email,
          unsubscribed: false,
        });

        if (contactResult.error && !isExistingContactError(contactResult.error.message)) {
          warnings.push('Member saved, but audience sync failed.');
        }
      } else {
        warnings.push('Member saved, but audience sync is not configured yet.');
      }

      const welcomeTemplateId = getResendWelcomeTemplateId();
      const unsubscribeUrl = process.env.SUPPER_CLUB_UNSUBSCRIBE_URL ?? null;
      const resolvedWelcomeTemplate = buildSupperClubWelcomeEmail({
        recipientEmail: email,
        unsubscribeUrl,
      });

      const emailResult = await resend.emails.send(
        welcomeTemplateId
          ? {
              from: getResendFromEmail(),
              to: email,
              subject: resolvedWelcomeTemplate.subject,
              template: {
                id: welcomeTemplateId,
                variables: {
                  email,
                  unsubscribe_url: unsubscribeUrl ?? '',
                },
              },
            }
          : {
              from: getResendFromEmail(),
              to: email,
              subject: resolvedWelcomeTemplate.subject,
              html: resolvedWelcomeTemplate.html,
              text: resolvedWelcomeTemplate.text,
            },
      );

      if (emailResult.error) {
        warnings.push('Member saved, but confirmation email could not be sent.');
      }
    } catch (resendError) {
      console.error('Resend processing failed:', resendError);
      warnings.push('Member saved, but email workflow is not configured yet.');
    }

    return NextResponse.json(
      {
        message: 'You are officially a member of the Secret Garden Supper Club.',
        warnings,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Member signup failed:', error);

    if (error instanceof Error && error.name === 'FirebaseAdminConfigError') {
      return NextResponse.json(
        {
          message: 'Signup is temporarily unavailable while Firebase Admin is being configured.',
          details: error.message,
        },
        { status: 503 },
      );
    }

    return NextResponse.json({ message: 'Unable to process membership signup right now.' }, { status: 500 });
  }
}
