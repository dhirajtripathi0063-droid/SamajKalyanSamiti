import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Samaj Kalyan Samiti | समता • सेवा • विकास | Official NGO Portal',
  description:
    'Official website and Donation Management System of Samaj Kalyan Samiti. Dedicated to Gaushala & cow protection, child education, healthcare camps, rural welfare, and community empowerment with 80G tax benefits.',
  keywords: [
    'Samaj Kalyan Samiti',
    'समाज कल्याण समिति',
    'NGO donation',
    'Gaushala cow protection',
    '80G tax exemption donation',
    'Child education NGO Lucknow UP',
    'Rural development India',
    'Razorpay NGO donation',
  ],
  authors: [{ name: 'Samaj Kalyan Samiti' }],
  icons: {
    icon: '/images/logo.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col font-sans bg-slate-50/50 text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
