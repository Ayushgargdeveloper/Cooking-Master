import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cooking To-Do Planner",
  description: "Generate accessible meal plans, grocery lists, substitutions, and budget reports from local data."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
