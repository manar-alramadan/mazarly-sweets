
import "@fontsource/cairo/400.css";
import "@fontsource/cairo/500.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import "@fontsource/cairo/800.css";
import { CartProvider } from "../context/CartContext";
import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
export const metadata = {
    title: "حلويات المازرلي",
    description: "حلويات المازرلي - مذاق يجمع الفخامة والأصالة",
};

export default function RootLayout({ children }) {
    return (
        <html lang="ar" dir="rtl" className="h-full antialiased">
        <body className="min-h-full flex flex-col">
        <CartProvider>
        <Navbar />
        {children}
        <Footer />
        <a
            href="https://wa.me/963937481961"
            className="floating-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل معنا عبر واتساب"
            title="اطلب الآن عبر واتساب"
        >
            <svg
                viewBox="0 0 24 24"
                width="27"
                height="27"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M12.04 2a9.93 9.93 0 0 0-8.53 15.02L2.2 22l5.1-1.34A9.94 9.94 0 1 0 12.04 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.03.8.81-2.95-.2-.31A8.2 8.2 0 1 1 12.04 20.2Zm4.5-6.14c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.12-.17.25-.65.8-.8.96-.15.17-.3.19-.55.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.36-1.7-.14-.25-.02-.38.1-.5.11-.1.25-.27.37-.41.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.08s.9 2.42 1.02 2.59c.12.16 1.76 2.68 4.26 3.76.6.26 1.06.42 1.42.54.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.16-.48-.29Z" />
            </svg>
        </a>
        </CartProvider>
        </body>
        </html>
    );
}
