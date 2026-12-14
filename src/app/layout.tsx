import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dirisinapu Rushin Abhishek | Data Science, AI & Analytics Portfolio",
  description:
    "Portfolio of Dirisinapu Rushin Abhishek — B.Tech CSE (AI & Data Science) student building production RAG pipelines, multi-agent AI systems, data analytics workflows, and full-stack applications.",
  keywords: [
    "Dirisinapu Rushin Abhishek",
    "Data Science Portfolio",
    "Data Analytics",
    "AI Engineer",
    "RAG",
    "LangGraph",
    "Python",
    "FastAPI",
    "Next.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col selection:bg-sky-500/30 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
