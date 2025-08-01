import Header from "@/components/Header";
import "../globals.css";
import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import Footer from "@/components/Footer";

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  title: "Интернет-магазин дверей",
  description:
    "Откройте для себя нашу коллекцию дверей премиум-класса, созданных с безупречным качеством и стилем.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`bg-[var(--background)] text-[var(--text-primary)] ${workSans.className}`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
