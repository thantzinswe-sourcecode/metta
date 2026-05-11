import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Myanmar } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoMyanmar = Noto_Sans_Myanmar({
  variable: "--font-noto-myanmar",
  subsets: ["myanmar"],
  weight: ["100", "300", "400", "500", "700", "900"],
  display: "swap",
  fallback: ["Pyidaungsu", "Myanmar3", "Padauk", "sans-serif"],
});

export const metadata: Metadata = {
  title: "မေတ္တာသုတ် ခရီးစဉ်ပြက္ခဒိန်",
  description: "မေတ္တာသုတ် အစီအစဉ်နှင့် နေ့စဉ်လုပ်ဆောင်ရန် သတ်မှတ်ချက်များ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="my"
      className={`${geistSans.variable} ${geistMono.variable} ${notoMyanmar.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
