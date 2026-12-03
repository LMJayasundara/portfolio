'use server';

import { createClient } from '@aws-amplifygen3/backend-client-js';
import { fromNodeProviderChain } from '@aws-sdk/credential-providers';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { render } from '@react-email/render';
import { contactSchema, type ContactInput } from '@/lib/contact-schema';
import { NotificationEmail } from '@/emails/notification';
import { ConfirmationEmail } from '@/emails/confirmation';

const OWNER_EMAIL = 'jmlahirujayasundara@gmail.com'; // Receives messages; must be SES-verified to send.

// Both clients use the Amplify environment's IAM role through the default credential chain,
// so there are no keys to store. Amplify sets AMPLIFY_BACKEND_URL in every deployment.
const credentials = fromNodeProviderChain();
const db = process.env.AMPLIFY_BACKEND_URL
  ? createClient(process.env.AMPLIFY_BACKEND_URL, { awsCredentialsProvider: credentials })
  : null;
// ponytail: the AWS organization only allows ap-southeast-2; SES_REGION overrides it.
const ses = new SESClient({ region: process.env.SES_REGION || 'ap-southeast-2', credentials });

function sendEmail(from: string, to: string, subject: string, html: string) {
  return ses.send(
    new SendEmailCommand({
      Source: `${from} <${OWNER_EMAIL}>`,
      Destination: { ToAddresses: [to] },
      Message: {
        Subject: { Data: subject, Charset: 'UTF-8' },
        Body: { Html: { Data: html, Charset: 'UTF-8' } },
      },
    })
  );
}

export async function sendContactEmail(input: ContactInput) {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, message: 'Please check the form and try again.' };
  }
  const { firstName, lastName, email, message } = parsed.data;
  const fullName = `${firstName} ${lastName}`;
  const submittedAt = new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' });

  // 1. Save the message. Either this or the notification email must work, or it's lost.
  let saved = false;
  if (db) {
    const { error } = await db
      .from('contact_messages')
      .insert({ first_name: firstName, last_name: lastName, email, message });
    if (error) console.error('Failed to save contact message:', error);
    saved = !error;
  } else {
    console.warn('AMPLIFY_BACKEND_URL is not set, so the message was not saved.');
  }

  // 2. Notification to my inbox.
  let notified = false;
  try {
    const html = await render(
      <NotificationEmail fullName={fullName} email={email} message={message} submittedAt={submittedAt} />
    );
    await sendEmail('Lahiru Contact Form', OWNER_EMAIL, `New portfolio contact from ${fullName}`, html);
    notified = true;
  } catch (err) {
    console.error('Failed to send notification email:', err);
  }

  if (!saved && !notified) {
    return { success: false, message: 'Failed to send your message. Please try again later.' };
  }

  // 3. Confirmation to the sender. Non-critical: the message is already saved or delivered.
  try {
    const html = await render(<ConfirmationEmail firstName={firstName} message={message} />);
    await sendEmail('Lahiru Madushan', email, `Thanks for contacting me, ${firstName}!`, html);
  } catch (err) {
    console.error('Failed to send confirmation email:', err);
  }

  return {
    success: true,
    message: 'Your message has been sent successfully! I’ll get back to you as soon as I can.',
  };
}
