import type { ReactNode } from "react";
import { ThemeProvider } from "@/context/ThemeProvider";
import { IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "Harshil Patel",
};

const serif = IBM_Plex_Serif({
  variable: "--serif",
  style: "normal",
  weight: ["100", "200", "400"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={serif.variable}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
