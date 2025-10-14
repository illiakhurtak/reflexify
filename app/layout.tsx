import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reflexify — Платформа підтримки ветеранів",
  description: "Reflexify допомагає ветеранам знайти психотерапевта, курси, вакансії та отримати миттєву підтримку.",
  icons: [{ rel: "icon", url: "/logo.png" }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
