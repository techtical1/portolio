import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Techtical Solution — Portfolio",
  description:
    "UI/UX & Product Design Studio specializing in SaaS dashboards, AI interfaces, and mobile app design.",
  keywords: [
    "UI/UX design",
    "SaaS dashboard",
    "product design",
    "Figma",
    "mobile app design",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="/" className="header-logo">
          <span className="dot" />
          Techtical Solution
        </a>
        <nav className="header-nav">
          <a href="/#projects">Work</a>
          <a href="/#reviews">Reviews</a>
          <a
            href="https://fiverr.com/techticaldesign"
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            Hire Us →
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="site-container">
        <p>
          © {year}{" "}
          <a
            href="https://fiverr.com/techticaldesign"
            target="_blank"
            rel="noopener noreferrer"
          >
            Techtical Solution
          </a>
          . Crafted with precision.
        </p>
      </div>
    </footer>
  );
}
