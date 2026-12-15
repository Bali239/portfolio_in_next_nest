import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageMotion } from "@/components/motion/PageMotion";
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
  title: "Developer Portfolio",
  description: "Selected full-stack projects and engineering work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth bg-[#1d1d1d] font-sans text-[#f4f2ee] antialiased selection:bg-[#f06445] selection:text-[#f4f2ee]`}
    >
      <body className="min-h-full overflow-x-hidden bg-[radial-gradient(ellipse_at_87%_14%,rgba(240,100,69,0.075),transparent_30%),#1d1d1d] font-sans text-[#f4f2ee]">
        <PageMotion>
          {children}
          <SiteFooter />
        </PageMotion>
      </body>
    </html>
  );
}
