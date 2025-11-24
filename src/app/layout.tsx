import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Warcraft/Dota Hero Manager",
  description: "Frontend Programming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 border-bottom border-primary">
          <div className="container">
            <a className="navbar-brand  " href="/">Warcraft/Dota Manager</a>
            <div className="navbar-nav ms-auto">
              <a className="nav-link" href="/heroes">My Heroes</a>
              <a className="nav-link" href="/explore">Ancient Archives</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}