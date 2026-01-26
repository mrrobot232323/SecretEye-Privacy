import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";

const inter = localFont({
  src: "../assests/fonts/Inter_28pt-Regular.woff2",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Secret Eye Documentation",
  description: "Documentation for Secret Eye App",
  icons: {
    icon: "https://www.secreteye.co.in/SecretEyeLogo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="antialiased bg-white text-black" style={{ fontFamily: 'var(--font-inter)' }}>
        <div className="flex min-h-screen flex-col bg-white">
          <main className="flex-1 max-w-4xl mx-auto p-6 md:p-12 w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
