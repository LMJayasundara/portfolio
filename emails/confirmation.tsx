import { Button, Heading, Text } from '@react-email/components';
import {
  EmailLayout,
  Eyebrow,
  MessageBox,
  SITE_URL,
  button,
  color,
  font,
  paragraph,
  title,
} from './layout';

interface ConfirmationEmailProps {
  firstName: string;
  message?: string;
}

/** Sent to the person who used the contact form. */
export const ConfirmationEmail = ({ firstName, message }: ConfirmationEmailProps) => {
  return (
    <EmailLayout
      preview={`Thanks for reaching out, ${firstName}. I’ll reply as soon as I can.`}
      footer="You’re receiving this because you used the contact form on lahirumadushan.com."
    >
      <Eyebrow>Message received</Eyebrow>

      <Heading as="h1" className="lj-fg" style={title}>
        Thanks, <em>{firstName}</em>.
      </Heading>

      <Text className="lj-muted" style={paragraph}>
        I&apos;ve received your message and I&apos;ll get back to you as soon as possible. Thanks
        for taking the time to reach out.
      </Text>

      {message && <MessageBox label="Your message">{message}</MessageBox>}

      <Text className="lj-muted" style={{ ...paragraph, margin: '0 0 4px' }}>
        Best regards,
      </Text>
      <Text
        className="lj-fg"
        style={{
          margin: '0 0 28px',
          fontFamily: font.serif,
          fontSize: '24px',
          lineHeight: '28px',
          color: color.foreground,
        }}
      >
        Lahiru <em>Jayasundara</em>
      </Text>

      <Button href={`${SITE_URL}/projects`} className="lj-button" style={button}>
        See my work →
      </Button>
    </EmailLayout>
  );
};

export default ConfirmationEmail;
