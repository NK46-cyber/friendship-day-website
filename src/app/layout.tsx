import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "An Eternal Bond | A Universe Created For You",
  description: "A cinematic 12-chapter interactive journey celebrating friendship, memories, and eternal bond.",
  keywords: ["Friendship", "Interactive Website", "Cinematic Experience", "Memories"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#030308] text-white selection:bg-purple-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
