import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["vietnamese", "latin"] });

export const metadata: Metadata = {
  title: "WebDev Studio - Dịch vụ thiết kế website chuyên nghiệp",
  description:
    "Thiết kế website chuyên nghiệp, hiện đại, chuẩn SEO. Landing page, web bán hàng, web doanh nghiệp với giá cả cạnh tranh.",
  keywords: [
    "thiết kế website",
    "landing page",
    "web bán hàng",
    "SEO website",
    "lập trình web",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>{children}</body>
    </html>
  );
}