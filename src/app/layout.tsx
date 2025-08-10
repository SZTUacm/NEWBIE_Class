import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "ACM集训队训练平台",
  description: "专为ACM集训队新生设计的训练比赛展示和题解集合平台",
  keywords: ["ACM", "算法", "竞赛", "编程", "集训队", "题解"],
  authors: [{ name: "ACM集训队" }],
  openGraph: {
    title: "ACM集训队训练平台",
    description: "专为ACM集训队新生设计的训练比赛展示和题解集合平台",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ACM集训队训练平台",
    description: "专为ACM集训队新生设计的训练比赛展示和题解集合平台",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`antialiased bg-background text-foreground`}
      >
        <Navbar />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
