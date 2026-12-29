import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Calhoun Family Hub",
    template: "%s | The Calhoun Family Hub",
  },
  description:
    "Connecting the Calhoun Family across South Carolina, Midwest, East, West & South — family updates, reunion events, photo memories, regional branches, and directory.",
  icons: {
    icon: "/images/calhoun-shield.png",
    apple: "/images/calhoun-shield.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-parchment text-charcoal font-sans antialiased selection:bg-royal-purple selection:text-parchment">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
