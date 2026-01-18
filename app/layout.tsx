import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";


export const metadata: Metadata = {
  title: "ME-Commerce",
  description: "Go to personalized commerce app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className='flex min-h-full flex-col bg-white'
      >
        <Navbar />
        <main className="grow container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
