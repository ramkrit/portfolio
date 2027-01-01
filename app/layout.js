import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";

export const metadata = {
  title: "Ramkrit | Senior Software Engineer · Backend, Full Stack & AI",
  metadataBase: new URL("https://ramkrit.in"),
  alternates: { canonical: "/" },
  description:
    "Senior Software Engineer with 5+ years of experience in Node.js, NestJS, TypeScript, MERN, microservices, finance ERP, NHS healthcare SaaS, and AI agents. Explore projects, experience and technical skills.",
  openGraph: {
    title: "Ramkrit | Senior Software Engineer",
    description: "Backend systems, full-stack development and applied AI across healthcare, finance, automotive and logistics.",
    url: "https://ramkrit.in",
    siteName: "Ramkrit",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastContainer />
        <main className="min-h-screen relative mx-auto px-6 sm:px-10 lg:max-w-[82rem] text-white">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>
        <Footer />
        <Analytics />
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
