// Story: WS-01 | Owner: Nazish | Root layout with Inter font, AuthProvider, Navbar, and Footer
import '../styles/theme.css';
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "North Tourism — Explore Gilgit-Baltistan",
  description:
    "Live road status, trusted local volunteers and smart trip planning for Gilgit-Baltistan.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#F4FBF6] text-brand-ink antialiased selection:bg-brand-accent selection:text-brand-ink overflow-x-hidden">
        <AuthProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
