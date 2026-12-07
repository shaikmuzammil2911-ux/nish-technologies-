import Script from 'next/script';
import SkyEnhancements from '../components/SkyEnhancements';

export const metadata = {
  title: 'Nish Technologies Inc (NTI) | Stipend-Based Internship & Qualifier Platform',
  description:
    'Join NTI stipend-based internship program across 25+ cutting-edge domains. Work on real-world projects, earn ₹30,000/month stipend, and take the NTI Qualifier Test.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#38bdf8" />
        <link rel="stylesheet" href="/css/styles.css" />
        <link rel="stylesheet" href="/css/sky-theme.css" />
      </head>
      <body>
        {children}
        <SkyEnhancements />
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
