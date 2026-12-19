import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/jetbrains-mono";
import { site } from "@/lib/content";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const description =
  "Portfolio de Irina D'Andrea, desarrolladora Full Stack Jr (React, Next.js, NestJS, TypeScript) en Buenos Aires, Argentina.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Irina D'Andrea | Desarrolladora Full Stack",
  description,
  keywords: ["Irina D'Andrea", "desarrolladora full stack", "React", "Next.js", "NestJS", "TypeScript", "portfolio", "Buenos Aires"],
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: site.url,
    title: "Irina D'Andrea | Desarrolladora Full Stack",
    description,
    siteName: "Irina D'Andrea",
  },
  twitter: { card: "summary_large_image", title: "Irina D'Andrea | Desarrolladora Full Stack", description },
};

export const viewport: Viewport = { themeColor: "#0e0e0d" };

// Aplica el tema guardado antes de pintar, para evitar el parpadeo
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
