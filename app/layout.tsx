import type { Metadata } from "next";
import Header from "./components/header/page";

export const metadata: Metadata = {
  title: "Shopping App",
  description: "A simple shopping application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header/>
        {children}
      </body>
    </html>
  );
}
