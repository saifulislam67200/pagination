"use client";

import { useParams, useRouter } from "next/navigation";
import {
  useGetProductsQuery,
  useUpdateProductMutation,
} from "@/redux/features/product/product.api";

import { Formik, Form, Field, ErrorMessage } from "formik";
import { productSchema } from "@/schema/productSchema";
import { toFormikValidate } from "zod-formik-adapter";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data } = useGetProductsQuery({});
  const [updateProduct] = useUpdateProductMutation();

  const productId = Array.isArray(id) ? id[0] : id;

  if (!productId) return <p className="p-10 text-center">Invalid product ID</p>;

  const product = data?.items?.find(
    (p: { _id: string }) => p._id === productId,
  );

  if (!product)
    return <p className="p-10 text-center">Loading product data...</p>;

  return (
    <section className="max-w-xl mx-auto">
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-6 text-slate-800 ">
          Edit Product
        </h2>

        <Formik
          initialValues={{
            name: product.name || "",
            description: product.description || "",
            price: Number(product.price) || 0,
            currency: product.currency || "USD",
            inStock: product.inStock ?? true,
            quantity: Number(product.quantity) || 0,
            category: product.category || "",
            images: Array.isArray(product.images)
              ? product.images.join(", ")
              : product.images || "",
          }}
          validate={toFormikValidate(productSchema)}
          onSubmit={async (values) => {
            try {
              const payload = {
                _id: productId,
                ...values,
                price: String(values.price),
                quantity: Number(values.quantity),
                images:
                  typeof values.images === "string"
                    ? values.images
                        .split(",")
                        .map((img) => img.trim())
                        .filter(Boolean)
                    : values.images,
              };

              await updateProduct({ id: productId, data: payload }).unwrap();
              alert("Updated successfully!");
              router.push("/");
            } catch (error) {
              console.error("Update failed:", error);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-lg font-semibold pb-2">
                  Product Name
                </label>
                <Field
                  name="name"
                  className="w-full border border-amber-300 p-2 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-lg font-semibold mb-1">
                  Description
                </label>
                <Field
                  as="textarea"
                  name="description"
                  className="w-full border p-2 rounded-lg h-24 outline-none"
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-lg font-semibold mb-1">
                    Price
                  </label>
                  <Field
                    name="price"
                    type="number"
                    className="w-full border p-2 rounded-lg outline-none"
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold mb-1">
                    Quantity
                  </label>
                  <Field
                    name="quantity"
                    type="number"
                    className="w-full border p-2 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-lg font-semibold mb-1">
                  Images url
                </label>
                <Field
                  name="images"
                  placeholder="url1, url2"
                  className="w-full border p-2 rounded-lg outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#5f27cd] text-white py-3 rounded-xl font-bold hover:bg-[#48209d] transition disabled:opacity-50 mt-4"
              >
                {isSubmitting ? "Updating..." : "Update Product"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
}
