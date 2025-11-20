// app/data/vulnerabilities.js

export const vulnerabilities = [
  {
    id: "CVE-2025-0001",
    title: "サンプル：XSS脆弱性（コメント機能）",
    severity: "High",
    category: "Web / XSS",
    discoveredAt: "2025-11-10",
    summary:
      "ユーザー入力をエスケープせずにHTMLとして出力していたため、スクリプトの埋め込みが可能になっていた。",
    reference: "https://example.com/report/xss-comment",
  },
  {
    id: "CVE-2025-0002",
    title: "サンプル：SQLインジェクション（ログイン処理）",
    severity: "Critical",
    category: "Web / SQLi",
    discoveredAt: "2025-11-05",
    summary:
      "プリペアドステートメントを使用しておらず、WHERE句に文字列連結を行っていたため、任意のクエリ実行が可能だった。",
    reference: "https://example.com/report/sqli-login",
  },
  {
    id: "LOCAL-001",
    title: "学習用：パスワード平文保存",
    severity: "Medium",
    category: "認証・認可",
    discoveredAt: "2025-10-28",
    summary:
      "ユーザーのパスワードをハッシュ化せずにデータベースへ保存しており、漏えい時の影響が非常に大きい状態だった。",
    reference: "https://example.com/report/plain-password",
  },
  {
    id: "LOCAL-002",
    title: "学習用：管理画面へのIP制限なし",
    severity: "Low",
    category: "アクセス制御",
    discoveredAt: "2025-09-15",
    summary:
      "管理画面にIPアドレス制限がなく、URLを知っていれば誰でもログイン画面にアクセスできる状態だった。",
    reference: "https://example.com/report/admin-ip-restriction",
  },
];
