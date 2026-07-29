import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pranav Mehta — Full Stack & MERN Developer",
  description:
    "Personal portfolio of Pranav Mehta, a Full Stack Developer and MERN Stack Specialist building responsive, modern, and engaging web experiences.",
  keywords: [
    "Pranav Mehta",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js",
    "Web Developer",
    "Portfolio",
    "Ahmedabad",
  ],
  authors: [{ name: "Pranav Mehta" }],
  creator: "Pranav Mehta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pranav-mehta-portfolio.vercel.app/", // TODO: Update with your actual live domain once deployed
    title: "Pranav Mehta — Full Stack & MERN Developer",
    description: "Crafting modern, responsive, and beautifully designed digital experiences.",
    siteName: "Pranav Mehta Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranav Mehta — Full Stack Developer",
    description: "Crafting modern, responsive, and beautifully designed digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-zinc-100 font-sans">
        {children}
      </body>
    </html>
  );
}
