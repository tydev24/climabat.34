import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Climabat.34 - Votre spécialiste du confort thermique",
  description:
    "Installation & dépannage de climatisation, chauffage et ventilation. Votre spécialiste du confort thermique à domicile.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
        <script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.onload = function() {
                if (window.Calendly) {
                  Calendly.initBadgeWidget({
                    url: 'https://calendly.com/micheledoire74/30min',
                    text: 'Prenez rendez-vous avec un expert',
                    color: '#FD7C17',
                    textColor: '#ffffff',
                    branding: true
                  });
                }
              };
            `,
          }}
        />
      </body>
    </html>
  )
}
