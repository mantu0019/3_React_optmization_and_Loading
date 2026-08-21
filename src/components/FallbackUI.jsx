import React from "react";

const FallbackUI = ({
  title = "Something went wrong",
  message = "We couldn't load this content. Please try again.",
  onRetry,
}) => {
  const handleReload = () => {
    window.location.reload();
  };
  return (
    <div className="flex min-h-[300px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-gray-200 bg-white px-6 py-10 text-center sm:min-h-[400px]">
      {/* Icon */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7 text-red-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
          />
        </svg>
      </div>

      {/* Text */}
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-gray-900 sm:text-lg">
          {title}
        </h3>
        <p className="max-w-sm text-sm text-gray-500">{message}</p>
      </div>

      {/* Actions */}
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        {onRetry && (
          <button
            onClick={onRetry}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 active:scale-95"
          >
            Try again
          </button>
        )}

        <button
          onClick={handleReload}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          Reload page
        </button>
      </div>
    </div>
  );
};

export default FallbackUI;