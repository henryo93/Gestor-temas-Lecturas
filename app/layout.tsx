import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ProveedorTemas } from "./contexto/TemasContexto";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gestor de Temas de Lectura",
  description: "Aplicación para gestionar tus temas de lectura interesantes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <ProveedorTemas>
          {children}
        </ProveedorTemas>
      </body>
    </html>
  );
}