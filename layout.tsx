import type React from "react"
import type { Metadata } from "next"
import { Work_Sans, Open_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-work-sans",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
})

export const metadata: Metadata = {
  title: "Roberto Yáñez Fica - Consultor Senior en Gestión y Excelencia Operacional",
  description:
    "Consultor Senior especializado en Gestión de Calidad, ISO 9001/27001, Excelencia Operacional y Ciberseguridad. Más de 10 años de experiencia en CODELCO y consultoría empresarial.",
  keywords: "consultor, gestión, calidad, ISO 9001, ISO 27001, excelencia operacional, ciberseguridad, CODELCO, Chile",
  authors: [{ name: "Roberto Reinier Yáñez Fica" }],
  creator: "Roberto Reinier Yáñez Fica",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${workSans.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
