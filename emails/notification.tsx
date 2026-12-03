import { Button, Heading, Hr, Link, Text } from '@react-email/components';
import { EmailLayout, Eyebrow, MessageBox, button, color, font, paragraph, title } from './layout';

interface NotificationEmailProps {
  fullName: string;
  email: string;
  message?: string;
  submittedAt: string;
}

/** Sent to me when someone uses the contact form. */
export const NotificationEmail = ({
  fullName,
  email,
  message,
  submittedAt,
}: NotificationEmailProps) => {
  const firstName = fullName.split(' ')[0] || fullName;
  const replyHref = `mailto:${email}?subject=${encodeURIComponent('Re: your message on lahirumadushan.com')}`;
  const preview = message ? `${fullName}: ${message.slice(0, 90)}` : `New message from ${fullName}`;

  return (
    <EmailLayout preview={preview} footer="Sent from the contact form on lahirumadushan.com.">
      <Eyebrow>New message</Eyebrow>

      <Heading as="h1" className="lj-fg" style={{ ...title, margin: '0 0 8px' }}>
        {fullName}
      </Heading>
      <Text style={{ ...paragraph, margin: 0 }}>
        <Link
          href={`mailto:${email}`}
          className="lj-accent"
          style={{ color: color.voltText, textDecoration: 'underline' }}
        >
          {email}
        </Link>
      </Text>

      <MessageBox label="Message">{message || '—'}</MessageBox>

      <Button href={replyHref} className="lj-button" style={button}>
        Reply to {firstName}
      </Button>

      <Hr className="lj-rule" style={{ margin: '28px 0 16px', borderColor: color.border }} />

      <Text
        className="lj-muted"
        style={{
          margin: 0,
          fontFamily: font.mono,
          fontSize: '12px',
          lineHeight: '18px',
          color: color.mutedForeground,
        }}
      >
        Received {submittedAt} (Colombo time)
      </Text>
    </EmailLayout>
  );
};

export default NotificationEmail;
