import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fly Park Indoor | A diversão ganha asas",
  description: "Viva uma experiência cheia de movimento no Fly Park Indoor, em Sorriso – MT. Consulte ingressos, atrações e informações.",
  metadataBase: new URL("https://www.flytrampolim.com"),
  openGraph: { title: "Fly Park Indoor", description: "A diversão ganha asas.", type: "website", locale: "pt_BR" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}