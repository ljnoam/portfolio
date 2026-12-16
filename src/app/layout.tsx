import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/i18n";
import { ClientLayout } from "@/components/client-layout";

const fontDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noam Leclapart-Jublot | Développeur IA, Backend & Mobile, Co-fondateur 3GEEKS",
  description:
    "Portfolio de Noam Leclapart-Jublot : apprenti ingénieur Big Data & Machine Learning à l'EFREI Paris (Thales LAS France), développeur backend et mobile, co-fondateur et président de 3GEEKS.",
  openGraph: {
    title: "Noam Leclapart-Jublot | Portfolio",
    description:
      "Apprenti ingénieur Big Data & ML (EFREI, Thales) et co-fondateur de 3GEEKS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <LanguageProvider>
            <ClientLayout>{children}</ClientLayout>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
