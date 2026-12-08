import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EvoAI - Smart AI Assistant",
  description: "Chat with EvoAI in any language, generate images, and get instant answers.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#131316",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#131316] text-zinc-100 antialiased selection:bg-purple-500/30 selection:text-purple-200 min-h-dvh">
        {children}
      </body>
    </html>
  );
}
