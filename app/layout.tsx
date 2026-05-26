import type { Metadata, Viewport } from "next";
import { Rubik, Heebo } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const rubik = Rubik({
  subsets: ["latin", "hebrew"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});
const heebo = Heebo({
  subsets: ["latin", "hebrew"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heebo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TOMY · כל השיווק שלך — ממקום אחד",
  description:
    "TOMY הוא סוכן AI ששולט בכל ערוצי השיווק של העסק שלך. שליטה חכמה, סוכן לידים, ומכונת תוכן — הכל ממקום אחד.",
  metadataBase: new URL("https://tomy.ai"),
  openGraph: {
    title: "TOMY · כל השיווק שלך — ממקום אחד",
    description: "AI marketing operating system for premium SMBs",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#001C32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${rubik.variable} ${heebo.variable}`}>
      <body className="font-sans antialiased bg-navy-800 text-white selection:bg-teal-400/40">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
