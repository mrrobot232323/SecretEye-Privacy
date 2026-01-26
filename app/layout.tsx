import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import "./globals.css";

const onest = localFont({
  src: "../assests/fonts/Onest-Regular.woff2",
  variable: "--font-onest",
  display: "swap",
});

const geologica = localFont({
  src: "../assests/fonts/Geologica_Cursive-Bold.woff2",
  variable: "--font-geologica",
  display: "swap",
});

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
    <html lang="en" className={`${onest.variable} ${geologica.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-white text-slate-900">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <div className="flex flex-1">
            {/* Sidebar */}
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 max-w-5xl mx-auto p-8 md:px-12 md:py-10">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
