import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "QORB – WhatsApp Automation for Growing Businesses",
    description: "QORB helps businesses reply instantly, qualify leads automatically, and close more deals using Official WhatsApp Business API — all on autopilot.",
    icons: {
        icon: "/logo.png",
        shortcut: "/logo.png",
        apple: "/logo.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} antialiased font-sans`}>
                {children}
            </body>
        </html>
    );
}
