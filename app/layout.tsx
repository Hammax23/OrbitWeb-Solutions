import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'WebOrbit Solutions | AI-Powered Web & Automation Experts',
  description:
    'WebOrbit Solutions is a global technology partner specializing in web development, AI automation, and cloud solutions.',
  icons: {
    icon: '/logo1.png',
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Add top padding so page content sits below the fixed Navbar */}
        <div className="pt-20">{children}</div>
      </body>
    </html>
  );
}
