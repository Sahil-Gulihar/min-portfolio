import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WebMcp } from "@/components/web-mcp";
import { DATA } from "@/data/resume";
import {
  SEARCH_DOCS,
  SEARCH_ENDPOINT,
  SEARCH_INSTRUCTIONS,
  SITE_DESCRIPTION,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const title = `${DATA.name} | AI and Infrastructure Engineer`;
const images = [{ url: "/og", width: 1200, height: 630, alt: title }];

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: title,
    template: `%s | ${DATA.name}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: DATA.name, url: DATA.url }],
  openGraph: {
    title,
    description: SITE_DESCRIPTION,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images,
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
  twitter: {
    title,
    description: SITE_DESCRIPTION,
    card: "summary_large_image",
    images,
  },
  other: {
    "agent:instructions": SEARCH_INSTRUCTIONS,
    "agent:endpoint": SEARCH_ENDPOINT,
    "agent:method": "GET",
    "agent:documentation": SEARCH_DOCS,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title={DATA.name}
          href="/rss.xml"
        />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased max-w-2xl mx-auto py-12 sm:py-24 px-6",
          fontSans.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            {children}
            <Navbar />
            <WebMcp />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
