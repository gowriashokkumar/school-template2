import "./globals.css";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-poppins bg-tertiary text-neutral">
        <Header />
        <Navbar />
        <main className="pt-[100px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
