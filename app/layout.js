export const metadata = {
  title: "Vulnerability Report",
  description: "脆弱性レポートサイト（高級カードUI）",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
