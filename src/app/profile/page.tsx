type Props = {
  searchParams: Promise<{ name?: string }>
}

export default async function ProfilePage({ searchParams }: Props) {

  const params = await searchParams

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold">
        Product Name: {params?.name}
      </h1>
    </div>
  )
}