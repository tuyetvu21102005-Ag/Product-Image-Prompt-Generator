import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ads Master | AI Product Image Prompt Generator",
  description: "Tạo prompt ảnh quảng cáo chuyên nghiệp trong 15 giây với công thức Ads Master System. Tối ưu cho Midjourney, DALL-E và Stable Diffusion.",
  keywords: ["prompt generator", "ai ads", "product photography", "marketing tool", "midjourney prompt"],
  openGraph: {
    title: "Ads Master | AI Product Image Prompt Generator",
    description: "Biến ý tưởng thành prompt quảng cáo triệu đô.",
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ads Master | AI Product Image Prompt Generator",
    description: "Tạo prompt ảnh quảng cáo chuyên nghiệp trong 15 giây.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
