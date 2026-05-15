import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DBMapr – Auto-generate Visual Database Relationship Maps",
  description: "Connect to your database and instantly generate interactive visual maps of table relationships, foreign keys, and data flow. Built for engineering teams and DBAs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d6dfda48-9689-465d-92fc-062b571f1b7f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
