import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Anandha Krishnan — Networking Engineer & Developer",
  description: "Networking Engineer & Developer at HCLTech specializing in network infrastructure, full-stack development, and automation testing. National Level Athlete.",
  openGraph: {
    title: "Anandha Krishnan — Portfolio",
    description: "Networking Engineer, Developer, Automation Tester, and National Level Athlete.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
