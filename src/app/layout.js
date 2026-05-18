import { Josefin_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ToastContainer } from "react-toastify";

const josefin = Josefin_Sans({
  variable: "--font-josefin-sans",
  weight: ["300","400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Wanderlust Travel Agency",
  description: "Discover Your Next Adventure with Wonderlust Travel Agency - Your Gateway to Unforgettable Journeys and Tailored Travel Experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${josefin.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />

        <main>{children}</main>
        <Footer />
        <ToastContainer />
      </body>
    </html>
  );
}
