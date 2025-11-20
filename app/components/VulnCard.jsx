export default function VulnCard({ vuln }) {
  return (
    <div className="card fade">
      <div className="text-sm text-gray-500">{vuln.id}</div>

      <h2 className="text-2xl font-semibold mt-1">{vuln.title}</h2>

      <div className="flex gap-2 mt-2 text-sm">
        <span className="px-2 py-1 bg-gray-100 rounded-lg text-gray-600 border border-gray-200">
          {vuln.category}
        </span>
        <span className="ml-auto text-gray-500">
          発見日：{vuln.discoveredAt}
        </span>
      </div>

      <p className="mt-4 text-gray-700 leading-relaxed">
        {vuln.summary}
      </p>

      <a
        href={vuln.reference}
        target="_blank"
        className="text-blue-600 hover:text-blue-500 mt-4 inline-block font-medium"
      >
        詳細を見る →
      </a>
    </div>
  );
}
