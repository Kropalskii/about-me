import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";

const body = Manrope({ variable: "--font-body", subsets: ["latin", "cyrillic"] });
const display = Unbounded({ variable: "--font-display", subsets: ["latin", "cyrillic"], weight: ["500", "700", "800"] });

export const metadata: Metadata = {
  title: "Динмухаммед Айтуганов — начинающий разработчик",
  description: "Студент Computer Science, AI-истории в Claude Code, проекты на Python и JavaScript, интерес к аналитике данных.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
