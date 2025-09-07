import type { Metadata } from "next";





export const metadata: Metadata = {
  title: "With Polyfills",
  description: "Next.js example with polyfills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
