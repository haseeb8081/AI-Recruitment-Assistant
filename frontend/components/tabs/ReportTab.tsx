interface Props {
  result: any;
}

export default function ReportTab({ result }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-4">
        Recruitment Report
      </h2>

      <a
        href={`http://127.0.0.1:8000/reports/${result.report_path}`}
        target="_blank"
        className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
      >
        Download Report
      </a>

    </div>
  );
}