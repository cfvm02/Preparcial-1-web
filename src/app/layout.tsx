import "./globals.css";
import type { Metadata } from "next";
import { AuthorsProvider } from "@/contexts/AuthorsContext";

export const metadata: Metadata = {
  title: "Autores",
  description: "CRUD simple",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        {/*para que todos puedan usar context pir fin */}
        <AuthorsProvider>{children}</AuthorsProvider>
      </body>
    </html>
  );
}
