import "./globals.css";
import { Jost } from "next/font/google";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import SugarcanePreloader from "@/components/SugarcanePreloader";
import CustomCursor from "@/components/CustomCursor";
import PageTransition from "@/components/PageTransition";

// Brand spec calls for Filson Pro (a paid font we don't have license files
// for yet). Jost is the closest free stand-in  geometric, circular
// counters, and  unlike most Filson-alikes on Google Fonts  a real
// italic, which the site's accent-word treatment relies on. Swap the
// import here for the licensed Filson Pro files whenever they arrive.
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jost",
});

export const metadata = {
  title: "Sugarcane Films & Studios",
  description: "Portfolio Website",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo.png", sizes: "192x192", type: "image/png" },
      { url: "/images/logo.png", sizes: "512x512", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jost.variable}>
      {/* suppressHydrationWarning added here handles browser extension injection safely */}
      <body
        className={`${jost.className} bg-ink text-cream overflow-x-hidden antialiased`}
        suppressHydrationWarning
      >
        <SugarcanePreloader />
        <CustomCursor />
        <Navbar />
        <main id="site-content" className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
