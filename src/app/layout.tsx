import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteName = "Weslley Junio | Desenvolvedor .NET / React / TypeScript";
const siteDescription =
  "Portfolio profissional de Weslley Junio Moreira de Souza, desenvolvedor de software com foco em .NET, C#, React e TypeScript.";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://weslley-junio-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Weslley Junio",
  },
  description: siteDescription,
  applicationName: "Portfolio Weslley Junio",
  keywords: [
    "Weslley Junio",
    "Weslley Junio Moreira de Souza",
    "Desenvolvedor de software",
    "Desenvolvedor .NET",
    "C#",
    "React",
    "TypeScript",
    "Portfolio",
    "Frontend",
    "Backend",
  ],
  authors: [{ name: "Weslley Junio Moreira de Souza" }],
  creator: "Weslley Junio Moreira de Souza",
  publisher: "Weslley Junio Moreira de Souza",
  alternates: {
    canonical: "/",
  },
  category: "technology",
  openGraph: {
    title: siteName,
    description: siteDescription,
    url: siteUrl,
    siteName: "Portfolio Weslley Junio",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08111f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
