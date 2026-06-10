import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";

export const metadata = {
  title: "Sugarcane Studio",
  description: "Portfolio Website",

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/images/logo.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white overflow-x-hidden">
        {/* TOP NAV */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* BOTTOM NAV */}
        <BottomNav />
      </body>
    </html>
  );
}