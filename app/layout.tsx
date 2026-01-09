import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import { ScrollAnimationProvider } from "@/contexts/ScrollAnimationContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { ToastProvider } from "@/contexts/ToastContext";
import PopupForm from "@/components/PopupForm";

// Lato font for body text (secondary typography)
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"], // Normal, Bold, Black
  variable: "--font-lato",
  display: "swap",
});

// Note: Bell MT is a system font, so we'll use it via CSS @font-face or fallback
// Bell MT is typically available on Windows systems

export const metadata: Metadata = {
  title: "Shree Kantha Jewellers - Luxury Jewelry",
  description: "Crafted with care. Inspired by tradition",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lato.variable} antialiased`}>
        <ScrollAnimationProvider>
          <MenuProvider>
            <ToastProvider>
              <Loader>{children}</Loader>
              <PopupForm />
            </ToastProvider>
          </MenuProvider>
        </ScrollAnimationProvider>
      </body>
    </html>
  );
}

