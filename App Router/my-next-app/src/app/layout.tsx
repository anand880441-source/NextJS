
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";
import {Bebas_Neue, Noto_Serif_Gujarati, Caveat, Rajdhani} from 'next/font/google'

const bebasNeue = Bebas_Neue({weight: "400"})
const notoSerifGujarati = Noto_Serif_Gujarati({weight: "400"})
const caveat = Caveat({subsets:["latin"], weight: "400"})
const rajdhani = Rajdhani({subsets:["latin"], weight: "400"})

export const metadata: Metadata = {
  title: "My Next App",
  description: "My Next.js learning project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className={rajdhani.className} >{children}</main>
      </body>
    </html>
  );
}
