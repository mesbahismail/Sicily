import type { Metadata, Viewport } from "next"
import { Libre_Caslon_Text, Montserrat, Oswald } from "next/font/google"

import { FloatingThemeToggle, ThemeScript } from "@/components/sicily/theme-toggle"
import { siteConfig } from "@/components/sicily/site-config"

import "./globals.css"

const caslon = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-caslon",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
})

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Restaurant template`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: { icon: "/sicily/logo.svg" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#121213" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${caslon.variable} ${montserrat.variable} ${oswald.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-svh overflow-x-clip antialiased">
        {children}
        <FloatingThemeToggle />
      </body>
    </html>
  )
}
