import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components';

// The site's look for email: cream and charcoal with one volt accent. Most mail apps
// ignore web fonts, so every stack ends in a font they do have.
export const SITE_URL = 'https://lahirumadushan.com';

export const color = {
  background: '#fffcf4',
  card: '#ffffff',
  foreground: '#1e1b1b',
  muted: '#f3efe4',
  mutedForeground: '#67615a',
  border: '#e8e2d4',
  volt: '#c9f24d',
  voltText: '#4a6608',
};

export const font = {
  serif: "'Instrument Serif', Georgia, 'Times New Roman', serif",
  sans: "Geist, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  mono: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
};

// Mail apps that honour dark mode (Apple Mail, iOS, Outlook) get the site's dark theme.
const darkModeCss = `
  :root { color-scheme: light dark; supported-color-schemes: light dark; }
  @media (prefers-color-scheme: dark) {
    .lj-bg { background-color: #1e1b1b !important; }
    .lj-card { background-color: #252221 !important; border-color: #3a3534 !important; }
    .lj-fg { color: #fffcf4 !important; }
    .lj-muted { color: #aaa399 !important; }
    .lj-box { background-color: #2e2b2a !important; }
    .lj-accent { color: #c9f24d !important; }
    .lj-button { background-color: #fffcf4 !important; color: #1e1b1b !important; }
    .lj-rule { border-color: #3a3534 !important; }
  }
`;

const fontsHref =
  'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap';

type EmailLayoutProps = {
  /** Inbox preview line. */
  preview: string;
  /** Line under the card, explaining why this email arrived. */
  footer: string;
  children: React.ReactNode;
};

/** Logo, a single white card for the content, and a quiet footer. */
export function EmailLayout({ preview, footer, children }: EmailLayoutProps) {
  return (
    <Html lang="en">
      <Head>
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <link rel="stylesheet" href={fontsHref} />
        <style dangerouslySetInnerHTML={{ __html: darkModeCss }} />
      </Head>
      <Preview>{preview}</Preview>
      <Body className="lj-bg" style={{ margin: 0, backgroundColor: color.background }}>
        {/* Mail apps copy Body's style onto an inner cell, so the page colour lives here too. */}
        <Section
          className="lj-bg"
          style={{
            padding: '40px 16px',
            backgroundColor: color.background,
            fontFamily: font.sans,
            color: color.foreground,
          }}
        >
          <Container style={{ maxWidth: '520px', margin: '0 auto' }}>
            <Link href={SITE_URL}>
              <Img
                src={`${SITE_URL}/icon-192.png`}
                width="40"
                height="40"
                alt="Lahiru Jayasundara"
                style={{ borderRadius: '10px' }}
              />
            </Link>

            <Section
              className="lj-card"
              style={{
                marginTop: '20px',
                padding: '32px',
                backgroundColor: color.card,
                border: `1px solid ${color.border}`,
                borderRadius: '14px',
              }}
            >
              {children}
            </Section>

            <Text
              className="lj-muted"
              style={{
                margin: '20px 0 0',
                fontFamily: font.mono,
                fontSize: '12px',
                lineHeight: '18px',
                color: color.mutedForeground,
              }}
            >
              {footer}
            </Text>
            <Text
              style={{
                margin: '8px 0 0',
                fontFamily: font.mono,
                fontSize: '12px',
                lineHeight: '18px',
              }}
            >
              <FooterLink href={SITE_URL}>lahirumadushan.com</FooterLink>
              <Separator />
              <FooterLink href="https://github.com/LMJayasundara">GitHub</FooterLink>
              <Separator />
              <FooterLink href="https://linkedin.com/in/lahirujayasundara">LinkedIn</FooterLink>
            </Text>
          </Container>
        </Section>
      </Body>
    </Html>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="lj-muted"
      style={{ color: color.mutedForeground, textDecoration: 'underline' }}
    >
      {children}
    </Link>
  );
}

function Separator() {
  return (
    <span className="lj-muted" style={{ color: color.mutedForeground, padding: '0 8px' }}>
      ·
    </span>
  );
}

/** Mono label with a volt dot: "● MESSAGE RECEIVED". */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <Text
      className="lj-muted"
      style={{
        margin: '0 0 12px',
        fontFamily: font.mono,
        fontSize: '12px',
        lineHeight: '16px',
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: color.mutedForeground,
      }}
    >
      <span style={{ color: color.voltText }} className="lj-accent">
        ●
      </span>
      &nbsp;&nbsp;{children}
    </Text>
  );
}

/** The message, quoted on a soft fill. */
export function MessageBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Section
      className="lj-box"
      style={{
        margin: '24px 0',
        padding: '16px 18px',
        backgroundColor: color.muted,
        borderRadius: '10px',
      }}
    >
      <Text
        className="lj-muted"
        style={{
          margin: '0 0 6px',
          fontFamily: font.mono,
          fontSize: '11px',
          lineHeight: '16px',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: color.mutedForeground,
        }}
      >
        {label}
      </Text>
      <Text
        className="lj-fg"
        style={{
          margin: 0,
          fontSize: '15px',
          lineHeight: '24px',
          color: color.foreground,
          whiteSpace: 'pre-wrap',
        }}
      >
        {children}
      </Text>
    </Section>
  );
}

/** Body copy. */
export const paragraph = {
  margin: '0 0 16px',
  fontSize: '15px',
  lineHeight: '24px',
  color: color.mutedForeground,
} as const;

/** Serif title. */
export const title = {
  margin: '0 0 16px',
  fontFamily: font.serif,
  fontSize: '36px',
  lineHeight: '40px',
  fontWeight: 400,
  letterSpacing: '-0.02em',
  color: color.foreground,
} as const;

/** Charcoal pill button. */
export const button = {
  display: 'inline-block',
  padding: '12px 22px',
  backgroundColor: color.foreground,
  color: color.background,
  borderRadius: '9999px',
  fontSize: '14px',
  lineHeight: '20px',
  fontWeight: 500,
  textDecoration: 'none',
} as const;
