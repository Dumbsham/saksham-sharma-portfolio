import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", 
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk", 
});

export const metadata: Metadata = {
  title: "Saksham Sharma | AI/ML Engineer",
  description: "2nd year CSE student building LLMs, RAG pipelines and AI systems. Open to ML/AI internships.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Saksham Sharma | AI/ML Engineer",
    description: "2nd year CSE student building LLMs, RAG pipelines and AI systems. Open to ML/AI internships.",
    url: "https://sakshamsharma.dev", 
    siteName: "Saksham Sharma Portfolio",
    images: [
      {
        url: "https://og-image.vercel.app/Saksham%20Sharma.png?theme=dark&md=1&fontSize=100px&images=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fvercel-triangle-white.svg", // Placeholder simple OG
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  keywords: ["LLM", "RAG", "Fine-tuning", "Machine Learning", "AI Engineer", "Saksham Sharma", "GLBITM"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-background text-textPrimary antialiased selection:bg-primary selection:text-white`}>
        <div className="bg-grain min-h-screen flex flex-col">
          <CustomCursor />
          {children}
        </div>
      </body>
    </html>
  );
}
