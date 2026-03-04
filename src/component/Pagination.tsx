"use client";

import Link from "next/link";

interface Props {
  currentPage: number;
  totalPages: number;
  limit: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  limit,
}: Props) {
  const previousPage = Math.max(currentPage - 1, 1);
  const nextPage = Math.min(currentPage + 1, totalPages);

  return (
    <div className="flex gap-3 mt-6">
      <Link
        href={`/products?page=${previousPage}&limit=${limit}`}
        className={`px-4 py-2 bg-gray-200 rounded ${
          currentPage === 1 ? "opacity-50 cursor-not-allowed pointer-events-none" : ""
        }`}
      >
        Previous
      </Link>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <Link
        href={`/products?page=${nextPage}&limit=${limit}`}
        className={`px-4 py-2 bg-gray-200 rounded ${
          currentPage === totalPages ? "opacity-50 cursor-not-allowed pointer-events-none" : ""
        }`}
      >
        Next
      </Link>
    </div>
  );
}
