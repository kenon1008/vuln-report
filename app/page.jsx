import VulnCard from "./components/VulnCard";

const vulns = [
  {
    id: "CVE-XXXX-0001",
    title: "Bash Function Definitions RCE",
    category: "Remote Code Execution",
    summary: "環境変数を介して任意のコード実行が可能となる脆弱性。",
    discoveredAt: "2024-12-10",
    reference: "https://example.com"
  },
  {
    id: "CVE-XXXX-0002",
    title: "PhpMoAdmin Unauthenticated RCE",
    category: "Remote Code Execution",
    summary: "認証なしでモアドミン経由のコード実行が可能。",
    discoveredAt: "2024-12-10",
    reference: "https://example.com"
  },
];

export default function Home() {
  return (
    <div className="fade py-16 px-4">

      {/* タイトル */}
      <div className="section">
        <h1 className="text-4xl font-bold mb-2">脆弱性レポート</h1>
        <p className="text-gray-600">
          調査した脆弱性をカード形式でまとめています。
        </p>
      </div>

      {/* カード一覧 */}
      <div className="section space-y-6">
        {vulns.map(v => (
          <VulnCard key={v.id} vuln={v} />
        ))}
      </div>

    </div>
  );
}
