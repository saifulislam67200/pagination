"use client";

import { useRouter } from "next/navigation";

interface Props {
  currentLimit: number;
}

export default function PageSizeSelect({ currentLimit }: Props) {
  const router = useRouter();

  const handleLimitChange = (value: string) => {
    const limit = Number(value);
    router.push(`/products?page=1&limit=${limit}`);
  };

  return (
    <label className="text-sm flex items-center gap-2">
      Per page
      <select
        value={currentLimit}
        onChange={(event) => handleLimitChange(event.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={30}>30</option>
      </select>
    </label>
  );
}
