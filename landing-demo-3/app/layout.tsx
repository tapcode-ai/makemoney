// @ts-nocheck
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["vietnamese", "latin"] });

export const metadata: Metadata = {
  title: "SERENA Spa - Thư giãn & Làm đẹp",
  description:
    "SERENA Spa - Dịch vụ chăm sóc sức khỏe và sắc đẹp cao cấp. Đặt lịch online dễ dàng.",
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