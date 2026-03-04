"use client";

import { Product } from "@/types/product";
import {
  useGetProductsQuery,
  useDeleteProductMutation,
} from "@/redux/features/product/product.api";
import Link from "next/link";
import Image from "next/image";
//import { useRouter } from "next/navigation";

export default function ProductTable() {
  //const router = useRouter();
  const { data, isLoading, isError } = useGetProductsQuery({});
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const products: Product[] = data?.items ?? [];

  // --- DELETE FUNCTION ---
  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id).unwrap();
        alert("Product deleted successfully!");
      } catch (err) {
        alert("Failed to delete product");
      }
    }
  };

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (isError)
    return <p className="p-6 text-red-500">Failed to load products</p>;

  return (
    <section className="max-w-5xl mx-auto pt-4">
      <div className="pb-3">
        <Link href="/add">
          <button className="border border-gray-500 rounded-lg p-3 bg-[#5f27cd] text-white hover:bg-[#48209d] transition">
            + Add Product
          </button>
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-200 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Stock</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {products.map((product, index) => (
              <tr key={product._id} className="hover:bg-slate-50 transition">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3 font-medium text-slate-700">
                  <div className="flex items-center">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                      <Image
                        src={product.images?.[0] || "/placeholder.png"}
                        alt={product.name}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-slate-600">
                        {product.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">{product.category}</td>
                <td className="px-4 py-3">
                  {product.inStock ? (
                    <span className="text-green-600">In Stock</span>
                  ) : (
                    <span className="text-red-500">Out of Stock</span>
                  )}
                </td>
                <td className="px-4 py-3 font-semibold">
                  {product.currency} {product.price}
                </td>

                <td className="px-4 py-3 flex gap-2">
                  {/* --- EDIT BUTTON (Redirects to Form) --- */}
                  <Link
                    href={`/edit/${product._id}`}
                    className="rounded border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-100"
                  >
                    Edit
                  </Link>

                  {/* --- DELETE BUTTON --- */}
                  <button
                    onClick={() => handleDelete(product._id)}
                    disabled={isDeleting}
                    className="rounded border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100 disabled:opacity-50"
                  >
                    {isDeleting ? "..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
