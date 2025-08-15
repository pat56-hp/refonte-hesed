import Header from "@/components/header";
import "./globals.css";
import { Montserrat } from "next/font/google";
import Footer from "@/components/footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Hesed Organisation",
  description: "Mon site avec Tailwind + Montserrat",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={montserrat.variable}>
      <body className="font-montserrat bg-background text-foreground">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
