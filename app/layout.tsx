import "../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "ALX Coffee Shop",
  description: "Mobile-first coffee shop demo built with Next.js and Tailwind",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
