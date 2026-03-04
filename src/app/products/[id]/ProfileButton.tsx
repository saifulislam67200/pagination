"use client"

import { useRouter } from "next/navigation"

export default function ProfileButton(
  { name }: { name: string }
) {

  const router = useRouter()

  return (
    <button
      onClick={() => router.push(`/profile?name=${name}`)}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
    >
      Profile
    </button>
  )
}