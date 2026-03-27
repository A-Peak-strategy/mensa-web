import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/contexts/auth-context";
import { CartProvider } from "@/contexts/cart-context";
import { FavoritesProvider } from "@/contexts/favorites-context";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mensa.lk"),
  title: {
    default: "Mensa — The Art of Fine Dining",
    template: "%s | Mensa",
  },
  description:
    "Crafted traditions, seasonally refined. Premium bakes, custom cakes, and handcrafted treats.",
  keywords: ["Mensa", "bakery", "cakes", "pastries", "catering", "Sri Lanka", "fine dining", "custom cakes"],
  openGraph: {
    title: "Mensa — The Art of Fine Dining",
    description: "Crafted traditions, seasonally refined. Premium bakes, custom cakes, and handcrafted treats.",
    url: "https://mensa.lk",
    siteName: "Mensa",
    locale: "en_LK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mensa — The Art of Fine Dining",
    description: "Crafted traditions, seasonally refined. Premium bakes, custom cakes, and handcrafted treats.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen">
        <AuthProvider>
          <CartProvider>
            <FavoritesProvider>
              <AppShell>{children}</AppShell>
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: "#0C0702",
                    color: "#F9F6F2",
                    border: "1px solid rgba(148,79,28,0.25)",
                    borderRadius: "8px",
                  },
                  success: { iconTheme: { primary: "#944F1C", secondary: "#F9F6F2" } },
                  error: { iconTheme: { primary: "#c75c3a", secondary: "#F9F6F2" } },
                }}
              />
            </FavoritesProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

