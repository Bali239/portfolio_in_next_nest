import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageMotion } from "@/components/motion/PageMotion";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Muhammad Bilal | Full-stack AI Engineer",
    template: "%s | Muhammad Bilal",
  },
  description: "Selected product engineering work, case studies, and experience by Muhammad Bilal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth bg-[#1d1d1d] font-sans text-[#f4f2ee] antialiased selection:bg-[#f06445] selection:text-[#f4f2ee]"
    >
      <body className="min-h-full overflow-x-hidden bg-[radial-gradient(ellipse_at_87%_14%,rgba(240,100,69,0.075),transparent_30%),#1d1d1d] font-sans text-[#f4f2ee]">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <PageMotion>
          {children}
          <SiteFooter />
        </PageMotion>
      </body>
    </html>
  );
}
