import "./globals.css";
import BottomNav from "../components/BottomNav";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="pb-20 bg-gray-50">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}