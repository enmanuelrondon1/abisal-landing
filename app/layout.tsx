import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { theme, product } from "../config/active";

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: `${product.brand} — ${product.tagline}`,
  description: product.description,
  metadataBase: new URL("https://abisal-landing.vercel.app"), // cambia por tu dominio real
  openGraph: {
    title: `${product.brand} — ${product.tagline}`,
    description: product.description,
    images: ["/og-image.jpg"], // 1200x630px, lo agregamos a /public
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${product.brand} — ${product.tagline}`,
    description: product.description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: theme.colors.abyss900,
  width: "device-width",
  initialScale: 1,
};

const themeStyle = {
  "--color-abyss-950": theme.colors.abyss950,
  "--color-abyss-900": theme.colors.abyss900,
  "--color-abyss-800": theme.colors.abyss800,
  "--color-abyss-700": theme.colors.abyss700,
  "--color-accent": theme.colors.accent,
  "--color-accent-dim": theme.colors.accentDim,
  "--color-cream": theme.colors.cream,
  "--color-cream-dim": theme.colors.creamDim,
  "--color-metal": theme.colors.metal,
} as React.CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
      style={themeStyle}
    >
      <body className="min-h-full flex flex-col bg-abyss-900 text-cream">
        {children}
      </body>
    </html>
  );
}
