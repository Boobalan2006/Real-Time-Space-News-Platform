import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aeroin Space Module | Space News",
  description:
    "Stay updated with the latest space news, launches, and discoveries — powered by Aeroin Space Research Technology.",
  keywords: ["space", "news", "aeroin", "spaceflight", "rockets", "NASA"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} min-h-screen bg-gray-950 font-sans text-white antialiased`}
      >
        <Navbar />
        <main>{children}</main>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-gray-950 py-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Aeroin Space Research Technology. All
            rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
