import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Italiano — Научи италиански",
  description: "Приложение за учене на италиански за българи — от A1 до B2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" suppressHydrationWarning>
      <body className="bg-cream dark:bg-dark-bg text-navy dark:text-dark-text min-h-screen antialiased">
        <Navigation />
        <main className="lg:pl-64 pt-14 lg:pt-0 pb-20 lg:pb-0">
          <div className="page-enter">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
