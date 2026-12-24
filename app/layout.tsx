import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import ContextMenuGuard from "@/components/ContextMenuGuard";
import ThemeRegistry from "@/components/ThemeRegistry";
import site from "@/library/site.json";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter-file",
});

const playfair = localFont({
  src: "./fonts/playfair-display.woff2",
  weight: "400 900",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-playfair-file",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <ContextMenuGuard />
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeRegistry>{children}</ThemeRegistry>
        </AppRouterCacheProvider>
        <Analytics />
      </body>
    </html>
  );
}
