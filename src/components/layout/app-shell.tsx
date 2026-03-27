"use client";

import { Header } from "./header";
import { Footer } from "./footer";
import { ScrollTop } from "../scroll-top";
import { WhatsAppButton } from "../ui/whatsapp-button";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <ScrollTop />
      <WhatsAppButton />
    </>
  );
}
