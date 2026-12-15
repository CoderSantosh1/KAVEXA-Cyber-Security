import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";
import Motion from "@/components/common/Motion/Motion";
import { common } from "@/data";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: common.metadata.title, template: common.metadata.titleTemplate },
  description: common.metadata.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen overflow-x-clip">
        <Motion />
        <Header data={common.header} />
        <main>{children}</main>
        <Footer data={common.footer} />
      </body>
    </html>
  );
}
