"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import { useRouter } from "next/navigation";
import { toFormikValidationSchema } from "zod-formik-adapter";

import { productSchema } from "@/schema/productSchema";
import { useCreateProductMutation } from "@/redux/features/product/product.api";

const ProductForm = () => {
  const router = useRouter();
  const [createProduct] = useCreateProductMutation();

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-xl mt-8">
      <h2 className="text-center text-2xl pb-5 font-semibold">
        Create Product
      </h2>

      <Formik
        initialValues={{
          name: "",
          description: "",
          price: "",
          currency: "USD",
          inStock: false,
          quantity: "",
          category: "",
          images: "",
        }}
        validationSchema={toFormikValidationSchema(productSchema)}
        onSubmit={async (values, { resetForm }) => {
          try {
            const payload = {
              ...values,
              price: Number(values.price),
              quantity: Number(values.quantity),
              images: values.images
                .split(",")
                .map((img) => img.trim())
                .filter(Boolean),
            };

            await createProduct(payload).unwrap();

            resetForm();

            alert("Product created successfully");

            router.push("/product");
          } catch (error) {
            console.error("Create product error:", error);
          }
        }}
      >
        {() => (
          <Form className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 rounded-xl shadow">

            <div className="flex flex-col gap-1">
              <Field
                name="name"
                placeholder="Product Name"
                className="border p-2 rounded-lg w-full focus:outline-blue-500"
              />
              <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />
            </div>

            <div className="md:col-span-2 flex flex-col gap-1">
              <Field
                name="description"
                placeholder="Product Description"
                className="border p-2 rounded-lg w-full focus:outline-blue-500"
              />
              <ErrorMessage name="description" component="div" className="text-red-500 text-sm" />
            </div>

            <Field
              name="price"
              type="number"
              placeholder="Price"
              className="border p-2 rounded-lg w-full"
            />
            <ErrorMessage name="price" component="div" className="text-red-500 text-sm" />

            <Field
              name="quantity"
              type="number"
              placeholder="Quantity"
              className="border p-2 rounded-lg w-full"
            />
            <ErrorMessage name="quantity" component="div" className="text-red-500 text-sm" />

            <Field
              name="category"
              placeholder="Category"
              className="border p-2 rounded-lg w-full"
            />
            <ErrorMessage name="category" component="div" className="text-red-500 text-sm" />

            <div className="md:col-span-2 flex flex-col gap-1">
              <Field
                name="images"
                placeholder="Image URLs comma separated"
                className="border p-2 rounded-lg w-full"
              />
              <ErrorMessage name="images" component="div" className="text-red-500 text-sm" />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 transition text-white p-2 rounded-lg font-semibold"
              >
                Save Product
              </button>
            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ProductForm;