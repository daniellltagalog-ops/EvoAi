import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EvoAI - Smart AI Assistant",
  description: "Chat with EvoAI powered by Gemini",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
