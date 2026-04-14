import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Matcha House | Pure Energy",
  description: "Experience the collision of flavor with our signature hand-crafted iced matcha coffee.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-black text-white selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
