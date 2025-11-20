"use client";

import Image from "next/image";
import Link from "next/link";
import PresentationHeader from "../components/PresentationHeader";

export default function PresentationPage() {
  return (
    <div className="px-4 pb-20 space-y-10 fade-in">

      <PresentationHeader title="Splunk発表" />

      {/* 目次 */}
      <section className="cyber-panel max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold">📘 目次</h2>
        <ul className="list-disc list-inside text-slate-300 space-y-2 mt-3">
          <li>シナリオ（背景）</li>
          <li>Splunkログの分析結果</li>
          <li>今回調査する3つの脆弱性（RCE）</li>
          <li>調査方法</li>
          <li>デモ（Webサイト）</li>
          <li>まとめ</li>
        </ul>
      </section>

      {/* シナリオ */}
      <section className="cyber-panel max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold">🎯 シナリオ</h2>
        <p className="text-slate-300 leading-relaxed mt-3">
          Splunkの攻撃ログを分析したところ、Remote Code Execution（RCE）に分類される攻撃が複数観測されました。
          今回はその中でも頻度・重大性の高い3つの脆弱性を調査対象にしています。
        </p>
      </section>

      {/* Splunk画像 */}
      <section className="cyber-panel max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold">📊 Splunk攻撃ログ</h2>

        <div className="mt-4">
          <Image
            src="/splunk.png"
            alt="Splunk攻撃ログ"
            width={1200}
            height={800}
            className="cyber-image"
          />
        </div>
      </section>

      {/* 調査対象 */}
      <section className="cyber-panel max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold">🔥 調査対象（RCE）</h2>

        <ul className="list-disc list-inside text-blue-400 text-lg space-y-3 mt-3">
          <li>Bash.Function.Definitions.Remote.Code.Execution</li>
          <li>PhpMoAdmin.moadmin.php.Unauthenticated.Remote.Code.Execution</li>
          <li>Apache.Roller.OGNL.Injection.Remote.Code.Execution</li>
        </ul>
      </section>

      {/* 調査方法 */}
      <section className="cyber-panel max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold">🔍 調査方法</h2>
        <ul className="list-disc list-inside text-slate-300 space-y-2 mt-3">
          <li>CVEデータベースで基本情報を確認</li>
          <li>Exploit-DBで攻撃手法を確認</li>
          <li>技術ブログで追加分析</li>
          <li>必要に応じて安全環境でPoC検証</li>
        </ul>
      </section>

      {/* デモ */}
      <section className="cyber-panel max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4">🖥️ デモ（Webサイト）</h2>
        <p className="text-slate-300 leading-relaxed mb-4">
          調査した脆弱性は Next.js のサイトで一覧・検索可能にしています。
        </p>

        <Link href="/" className="cyber-btn">
          👉 Webサイトを見る（ホームへ）
        </Link>
      </section>

      {/* まとめ */}
      <section className="cyber-panel max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold">📌 まとめ</h2>
        <p className="text-slate-300 leading-relaxed mt-3">
          Splunkで観測されたRCE攻撃から3つの脆弱性を選び、深掘りしました。
          今後は攻撃再現・対策方法なども整理して Webサイトに追加していく予定です。
        </p>
      </section>
    </div>
  );
}
