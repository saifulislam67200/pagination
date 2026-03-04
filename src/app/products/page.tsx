import Link from "next/link";
import Image from "next/image";
import Pagination from "@/component/Pagination";
import PageSizeSelect from "@/component/PageSizeSelect";

interface Product {
  _id: string;
  name: string;
  images?: string[];
}

const LIMIT_OPTIONS = [10, 20, 30] as const;

function parsePage(value?: string) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    return 1;
  }

  return parsed;
}

function parseLimit(value?: string) {
  const parsed = Number(value);
  if (!LIMIT_OPTIONS.includes(parsed as (typeof LIMIT_OPTIONS)[number])) {
    return 10;
  }

  return parsed;
}

async function getProducts(page: number, limit: number) {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  const res = await fetch(`https://ecom-api.vercel.app/api/products?${query.toString()}`, {
    cache: "no-store",
  });

  return res.json();
}

type Props = {
  searchParams: Promise<{ page?: string; limit?: string }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = parsePage(params?.page);
  const limit = parseLimit(params?.limit);
  const data = await getProducts(page, limit);
  const products = data.items || [];
  const totalPages = data?.pagination?.pages ?? 1;
  const currentPage = data?.pagination?.page ?? page;

  return (
    <section className="w-full">
      <div className="max-w-5xl mx-auto p-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-center">Products</h1>
        </div>
        <div className="flex justify-end">
          <PageSizeSelect currentLimit={limit} />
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
          <Pagination totalPages={totalPages} currentPage={currentPage} limit={limit} />
        </div>
      </div>
    </section>
  );
}
