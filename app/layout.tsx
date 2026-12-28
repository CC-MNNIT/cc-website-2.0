import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Computer Coding Club, MNNIT Allahabad",
  description: "The Computer Coding Club of MNNIT Allahabad.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
