import type { Metadata, Viewport } from "next";
import { Archivo, Atkinson_Hyperlegible_Next, Doto } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/context/CartContext";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
  // next/font has no metrics for this family; fall back to the system face instead of a computed override.
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "Farmacia en Argüelles, Madrid | Contreras Alarcón",
  description:
    "Farmacia familiar en Argüelles (Madrid). Haz tu pedido en el catálogo, confírmalo online y recógelo en la farmacia. L–V 9:00–21:00, sábado 9:30–14:00.",
};

export const viewport: Viewport = {
  themeColor: "#0b5d37",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${archivo.variable} ${atkinson.variable} ${doto.variable}`}>
      <body className="antialiased flex flex-col min-h-screen">
        <CartProvider>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
          >
            Saltar al contenido
          </a>
          <Header />
          <main id="contenido" className="flex-grow">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
