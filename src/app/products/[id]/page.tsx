import Image from "next/image"
import { Metadata } from "next"
import ProfileButton from "./ProfileButton"


interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {

  const { id } = await params

  const res = await fetch(
    `https://ecom-api.vercel.app/api/products/${id}`,
    { cache: "no-store" }
  )

  const data = await res.json()

  const product = data

  return {
    title: product?.name || "Product Details"
  }
}

export default async function ProductDetails({ params }: Props) {

  const { id } = await params
  const res = await fetch(
    `https://ecom-api.vercel.app/api/products/${id}`,
    { cache: "no-store" }
  )

  const data = await res.json()

  const product = data

  if (!product) {
    return (
      <h1 className="text-center mt-10">
        Product Not Found
      </h1>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">

      <div className="grid md:grid-cols-2 gap-6 items-center">

        <div>
          <Image
            src={product.images?.[0]}
            alt={product.name}
            width={500}
            height={500}
            className="rounded-xl"
          />
        </div>

        <div>

          <h1 className="text-3xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 mb-4">
            {product.description}
          </p>

          <p className="text-xl font-semibold mb-4">
            {product.price} {product.currency}
          </p>

          <p className="mb-4">
            Stock: {product.inStock ? "Available" : "Out of Stock"}
          </p>

          <ProfileButton name={product.name} />

        </div>

      </div>
    </div>
  )
}