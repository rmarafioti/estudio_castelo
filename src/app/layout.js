// The root layout, around every page: the font, the navbar, the footer and the site-wide metadata.
import { Quicksand } from "next/font/google";

import ScrollToTop from "./_components/Scroll_To_top";
import Navbar from "./_layout/Navbar";
import Footer from "./_layout/Footer";

import "./globals.css";

export const metadata = {
  title: "Estudio Castelo",
  description: "Artist website",
};

const quicksand = Quicksand({
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={quicksand.className}>
      <body>
        <ScrollToTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
