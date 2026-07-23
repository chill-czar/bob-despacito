import "~/styles/globals.css";

import { type Metadata } from "next";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";

export const metadata: Metadata = {
  title: "Esposito Electric - Licensed Electrician in South Philly",
  description: "Licensed & Insured Master Electrician serving the Philadelphia area with technical precision and unwavering reliability.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@600;700;800&family=JetBrains+Mono:wght@500&family=Work+Sans:wght@400&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-background font-body-md relative overflow-x-hidden min-h-screen flex flex-col">
        {/* Global Grid Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[-1] opacity-50 flex justify-center">
          <div className="w-full max-w-container-max px-md mx-auto h-full grid grid-cols-4 md:grid-cols-12 gap-gutter">
            <div className="border-l border-r border-outline-variant/20 h-full col-span-1"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1 hidden md:block"></div>
            <div className="border-r border-outline-variant/20 h-full col-span-1"></div>
          </div>
        </div>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
