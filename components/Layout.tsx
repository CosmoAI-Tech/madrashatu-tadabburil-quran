import type { Metadata } from "next";
import { Jost, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const jost = Jost({
    subsets: ["latin"],
    variable: "--font-jost",
    display: "swap",
});

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-cormorant",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Darul Hikmah Academy | Islamic Madrasa",
    description: "Excellence in Islamic and Modern Education.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${jost.variable} ${cormorant.variable} antialiased`}
                suppressHydrationWarning
            >
                <Navbar />
                {children}
            </body>
        </html>
    );
}