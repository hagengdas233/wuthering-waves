import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "鸣潮 | Wuthering Waves Fan Page",
  description: "一个非官方的鸣潮粉丝向单页展示。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
