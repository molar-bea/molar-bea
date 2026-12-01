import type { Metadata } from "next";
import { Ultra, Fredoka, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const ultra = Ultra({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const fredoka = Fredoka({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Bea Molar — Portfolio",
  description: "A little corner of the internet — projects, skills, and journey by Bea Molar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ultra.variable} ${fredoka.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#EFE7D6] text-[#2D3B38] selection:bg-[#A54634]/20 selection:text-[#284B46]">
        {children}
      </body>
    </html>
  );
}