import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CartProvider } from "@/features/cart/cart-provider";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://rebecca.catpad.shop";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rebecca's",
    template: "%s | Rebecca's",
  },
  description: "Discover Rebecca's product information and ordering options.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
