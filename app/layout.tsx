import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aditya Rai — Full-Stack & ML Engineer",
  description:
    "Full-Stack Developer, Backend Engineer & ML Engineer. BCA student at Chandigarh University building modern web apps and intelligent systems.",
  keywords: [
    "Full Stack Developer",
    "Backend Developer",
    "ML Engineer",
    "React",
    "Next.js",
    "Python",
    "Machine Learning",
    "Aditya Rai",
  ],
  openGraph: {
    title: "Aditya Rai — Full-Stack & ML Engineer",
    description:
      "Full-Stack Developer, Backend Engineer & ML Engineer. Building modern web apps and intelligent systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Rai — Full-Stack & ML Engineer",
    description: "Full-Stack Developer, Backend Engineer & ML Engineer.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-bg-primary text-slate-200">
        {children}
      </body>
    </html>
  );
}
