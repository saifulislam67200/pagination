import { api } from "@/redux/api/api"
import { Product } from "@/types/product"


export const productApi = api.injectEndpoints({
  endpoints: (build) => ({

    getProducts: build.query({
      query: () => '/products',
      providesTags: ['products'],
    }),

    createProduct: build.mutation({
      query: (product: Product) => ({
        url: '/products',
        method: 'POST',
        body: product,
      }),
      invalidatesTags: ['products'],  
    }),

    updateProduct: build.mutation({
      query: ({ id, data}: { id: string, data: Product}) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['products'],  
    }),

    deleteProduct: build.mutation({
      query: (id: string) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['products'],  
    }),
    
    
  }),
})

export const { useGetProductsQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation } = productApi

