import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["vietnamese", "latin"] });

export const metadata: Metadata = {
  title: "Cafe Highlands - Quán cà phê sạch, không gian đẹp",
  description:
    "Cafe Highlands - Quán cà phê với không gian thoáng mát, đồ uống chất lượng, phù hợp làm việc và gặp gỡ bạn bè.",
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