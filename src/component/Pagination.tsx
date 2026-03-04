"use client";

import Link from "next/link";

interface Props {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({
  currentPage,
  totalPages,
}: Props) {
  return (
    <div className="flex gap-3 mt-6">
      <Link
        href={`/products?page=${currentPage - 1}`}
        className="px-4 py-2 bg-gray-200 rounded"
      >
        Previous
      </Link>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <Link
        href={`/products?page=${currentPage + 1}`}
        className={`px-4 py-2 bg-gray-200 rounded ${
          currentPage === totalPages ? "opacity-50 cursor-not-allowed pointer-events-none" : ""
        }`}
      >
        Next
      </Link>
    </div>
  );
}