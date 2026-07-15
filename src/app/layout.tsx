import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { ChatWidget } from "@/components/shared/ChatWidget";
import { StoreProvider } from "@/lib/store";
import { AuthProvider } from "@/lib/auth-context";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Real Projects. Real Code. Ship Faster.`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "developer marketplace",
    "MERN projects",
    "Next.js templates",
    "Flutter source code",
    "React UI kits",
    "buy source code",
  ],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${SITE_NAME} — Real Projects. Real Code. Ship Faster.`,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Real Projects. Real Code. Ship Faster.`,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: "/icon.svg",
  },
  verification: {
    google: "ORW-YEyb2V-e_kV5cs-ie-mNGudxkiUfhOcwSZkIn04",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-navy font-body text-white antialiased">
        <AuthProvider>
          <StoreProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ScrollToTop />
            <ChatWidget />
            <Toaster
              theme="dark"
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "#2E3547",
                  border: "1px solid rgba(46,230,214,0.3)",
                  color: "#FFFFFF",
                },
              }}
            />
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
