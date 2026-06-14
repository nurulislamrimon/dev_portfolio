import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Nurul Islam Rimon | Co-Founder at Expert Squad — Full-Stack MERN Developer",
  description:
    "Building software that helps businesses grow. Co-Founder at Expert Squad. Full-stack MERN developer specializing in scalable SaaS platforms, eCommerce systems, and business automation.",
  keywords: [
    "Nurul Islam Rimon",
    "Expert Squad",
    "MERN Developer",
    "Full Stack Developer",
    "SaaS Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Web Development",
    "Software Agency",
  ],
  authors: [{ name: "Nurul Islam Rimon" }],
  openGraph: {
    title: "Nurul Islam Rimon | Co-Founder at Expert Squad",
    description:
      "Building software that helps businesses grow. Full-stack MERN developer specializing in scalable SaaS platforms.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nurul Islam Rimon | Co-Founder at Expert Squad",
    description:
      "Building software that helps businesses grow. Full-stack MERN developer specializing in scalable SaaS platforms.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
