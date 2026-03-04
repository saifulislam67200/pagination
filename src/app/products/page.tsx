import Link from "next/link";
import Image from "next/image";
import Pagination from "@/component/Pagination";

interface Product {
  _id: string;
  name: string;
  images?: string[];
}

async function getProducts() {
  const res = await fetch("https://ecom-api.vercel.app/api/products", {
    cache: "no-store",
  });

  return res.json();
}

export default async function ProductsPage() {
  const data = await getProducts();
  const products = data.items || [];
  console.log(data)

  return (
    <section className="w-full">
      <div className="max-w-5xl mx-auto p-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-center">Products</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {products.map((product: Product) => (
            <Link key={product._id} href={`/products/${product._id}`}>
              <div className="border rounded-xl p-4 hover:shadow-lg transition">
                {product.images?.[0] && (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="rounded-lg"
                  />
                )}

                <h2 className="mt-3 font-semibold text-center">{product.name}</h2>
              </div>
            </Link>
          ))}
        </div>
        <div>
          <Pagination totalPages={data.pagination.pages } currentPage={data.pagination.page} />
        </div>
      </div>
    </section>
  );
}
