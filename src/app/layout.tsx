import "./globals.css";

export const metadata = {
  title: "David Ayeni | Full-Stack TypeScript / Next.js",
  description: "Full-stack developer specializing in TypeScript, Next.js, and modern web stacks.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-50 antialiased">
        {children}
      </body>
    </html>
  );
}
