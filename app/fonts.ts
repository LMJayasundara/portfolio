import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';

// Interface and body copy.
export const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

// Dates, tech badges, eyebrows and other machine-printed text.
export const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// The name and page titles. Regular weight only; italic for the last name.
export const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
});
