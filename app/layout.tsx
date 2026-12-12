// app/layout.tsx
import BottomNav from "@/components/BottomNav";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F5F5F5] text-black pb-[80px]">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}