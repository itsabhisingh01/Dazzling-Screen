import ClientTransition from "@/app/ClientTransition";
import { Geist, Geist_Mono, Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata = {
  title: "Dazzling Screens",
  description: "Private Theatre Booking",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} `}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
       <BookingProvider><ClientTransition>{children}</ClientTransition></BookingProvider>
      </body>
    </html>
  );
}

