import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Hasan Mahmud — Motion Designer", description: "Motion Designer & Visual Storyteller. Product motion, UI animation and visual content." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}