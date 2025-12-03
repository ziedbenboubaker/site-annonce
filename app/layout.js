import { Itim, Montserrat, Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

// Define fonts and variables
const itim = Itim({ weight: "400", subsets: ["latin"], variable: "--font-itim" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const roboto = Roboto({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-roboto" });

export const metadata = {
    title: "Site d’annonces BALLOUCHI",
    description: "Trouver les meilleures annonces en Tunisie. Vendez, achetez et publier votre annonce près de chez vous.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
        <body className={`${itim.variable} ${montserrat.variable} ${roboto.variable} font-sans flex flex-col min-h-screen bg-gray-50`}>
        <Header />
        <NavBar />
        <main className="flex-grow container mx-auto p-4 md:p-8">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    );
}