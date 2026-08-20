import { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
export const metadata: Metadata = {
  // Needed to turn the relative openGraph image path into an absolute URL.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Easely - create your own store in seconds by prompting",
  description:
    "Easely is a tool that allows you to create your own store in seconds by prompting. With Easely, you can easily set up your online store and start selling your products without any hassle.",
  icons: {
    icon: "/easely-mark.png",
    apple: "/easely-mark.png",
  },
  openGraph: {
    title: "Easely - create your own store in seconds by prompting",
    description:
      "Describe your shop and Easely builds the storefront, theme and product catalogue to match.",
    images: ["/easely-logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
  }) {
  
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
