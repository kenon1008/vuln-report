export default function PresentationHeader({ title }) {
  return (
    <header className="text-center py-10 fade-in">
      <h1 className="text-4xl font-extrabold text-slate-100 mb-2">
        {title}
      </h1>
      <p className="text-slate-400">
        Splunk Log Analysis / Remote Code Execution
      </p>
    </header>
  );
}
