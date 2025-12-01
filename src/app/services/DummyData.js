import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    getAllProducts: builder.query({
      query: () => `/products`,
    }),

    getDatabyid: builder.query({
      query: (id) => `/products/${id}`,
    }),

    getByAddproduct: builder.mutation({
      query: (newproduct) => ({
        url: `/products/add`,
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: newproduct,
      }),
    }),

    updatedPoductById: builder.mutation({
      query: ({ id, updateProduct }) => ({
        url: `/products/${id}`,
        headers: { "Content-Type": "application/json" },
        method: "PUT",
        body: updateProduct,
      }),
    }),

    deletedProductbyid: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetDatabyidQuery,
  useGetByAddproductMutation,
  useUpdatedPoductByIdMutation,
  useDeletedProductbyidMutation,
} = productApi;
