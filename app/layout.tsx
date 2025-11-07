import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: "Aditya // Full-Stack Developer",
  description: "Full-stack developer passionate about motion design, clean code, and immersive web experiences.",
  openGraph: {
    title: "Aditya // Full-Stack Developer",
    description: "Full-stack developer passionate about motion design, clean code, and immersive web experiences.",
    url: "https://adxtya.dev",
    siteName: "Aditya's Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya // Full-Stack Developer",
    description: "Full-stack developer passionate about motion design, clean code, and immersive web experiences.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${jetbrainsMono.variable} font-mono antialiased`}>
        {children}
      </body>
    </html>
  );
}
