import Image from "next/image";

export default function VulnDetail({ params }) {
  return (
    <div className="fade py-12 px-4">

      <div className="section">
        <div className="card">

          <h1 className="text-3xl font-bold mb-4">
            {params.id} の詳細
          </h1>

          <p className="text-gray-700 mb-6">
            このページでは選択した脆弱性の詳細情報をまとめます。
          </p>

          <h2 className="text-xl font-semibold mb-2">概要</h2>
          <p className="text-gray-700 mb-4">
            （ここに概要説明を入れる）
          </p>

          <h2 className="text-xl font-semibold mb-2 mt-8">Splunkログ例</h2>
          <Image
            src="/splunk.png"
            width={1000}
            height={600}
            className="image mt-2"
            alt="Splunk Log"
          />

          <h2 className="text-xl font-semibold mb-2 mt-8">対策</h2>
          <p className="text-gray-700 leading-relaxed">
            （ここに対策を入れる）
          </p>

        </div>
      </div>

    </div>
  );
}
