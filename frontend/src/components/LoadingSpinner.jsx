export const LoadingSpinner = ({ inline = false }) => {
  if (inline) {
    return (
      <span className="loading">
        <svg
          className="w-4 h-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </span>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="loading">
        <svg
          className="w-10 h-10 text-blue-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            strokeDasharray="15.7 47.1"
          />
        </svg>
      </div>
      <p className="text-gray-600 mt-4 text-sm">Loading...</p>
    </div>
  );
};

export const SkeletonLoader = () => {
  return (
    <div className="card">
      {Array(3)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="skeleton-row mb-4">
            {Array(5)
              .fill(0)
              .map((_, j) => (
                <div key={j} className="skeleton-item" />
              ))}
          </div>
        ))}
    </div>
  );
};

export const TableRowSkeleton = () => {
  return (
    <>
      {Array(4)
        .fill(0)
        .map((_, i) => (
          <tr key={i} className="animate-pulse">
            {Array(5)
              .fill(0)
              .map((_, j) => (
                <td key={j} className="px-6 py-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                </td>
              ))}
          </tr>
        ))}
    </>
  );
};
