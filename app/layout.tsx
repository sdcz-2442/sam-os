import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SamOS",
  description: "Sam's portfolio, built as an operating system.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
