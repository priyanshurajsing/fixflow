export default function Card({ title, description, status }) {
  return (
    <div className="border border-gray-200 rounded-lg p-5 bg-white hover:shadow-sm transition">
      {status && (
        <span className="inline-block text-xs font-medium px-2 py-0.5 rounded bg-gray-100 text-gray-700 mb-3">
          {status}
        </span>
      )}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}
