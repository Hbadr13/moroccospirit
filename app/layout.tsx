
import type { Metadata } from 'next';
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});
import './globals.css';


export const metadata: Metadata = {
  title: 'MoroccoSpirit.com - Explore Morocco',
  description: 'Find awesome hotels, tours, cars and activities in Morocco',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}