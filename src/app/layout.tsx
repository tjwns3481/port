import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "김서준 — Works",
  description:
    "프론트엔드 · 퍼블리싱 포트폴리오. 카드가 링 위에서 만나고 실처럼 갈라집니다.",
  metadataBase: new URL("https://roomy.page"),
  openGraph: {
    title: "김서준 — Works",
    description: "프론트엔드 · 퍼블리싱 포트폴리오",
    url: "https://roomy.page",
    siteName: "roomy.page",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
