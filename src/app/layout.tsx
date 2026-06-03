import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syed Bather Basha S | Digital Marketing Portfolio",
  description:
    "Digital marketing portfolio of Syed Bather Basha S — social media marketing, SEO, content strategy, and digital advertising specialist based in Thanjavur.",
  keywords: [
    "digital marketing",
    "social media marketing",
    "SEO",
    "content strategy",
    "Thanjavur",
    "Syed Bather Basha",
  ],
  authors: [{ name: "Syed Bather Basha S" }],
  openGraph: {
    title: "Syed Bather Basha S | Digital Marketing Portfolio",
    description:
      "Digital marketing professional specializing in social media, SEO, content, and paid advertising.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
