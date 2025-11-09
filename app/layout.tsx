export const metadata = {
  title: "Rezervo Tani - Video",
  description: "Video marketing p?r sallonin tuaj t? bukuris?",
};

import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sq">
      <body>{children}</body>
    </html>
  );
}
