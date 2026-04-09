// lib/features/products/productApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Product"],

  endpoints: (builder) => ({
    // ✅ GET ALL PRODUCTS
    getProducts: builder.query<any[], void>({
      query: () => "/products",
      transformResponse: (response: any[]) => {
        if (typeof window === "undefined") return response;

        const deleted = JSON.parse(localStorage.getItem("deletedIds") || "[]");
        return response.filter((p) => !deleted.includes(p.id));
      },
      providesTags: ["Product"],
    }),

    // ✅ GET PRODUCT BY ID (FIX)
    getProductById: builder.query<any, string | number>({
      query: (id) => `/products/${id}`,
    }),

    // ✅ CREATE PRODUCT
    createProduct: builder.mutation<any, Partial<any>>({
      query: (body) => ({
        url: "/products",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Product"],
    }),

    // ✅ UPDATE PRODUCT
    updateProduct: builder.mutation<any, { id: number } & Partial<any>>({
      query: ({ id, ...body }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body,
      }),
      async onQueryStarted({ id, ...body }, { dispatch }) {
        dispatch(
          productApi.util.updateQueryData("getProducts", undefined, (draft) => {
            const index = draft.findIndex((p) => p.id === id);
            if (index !== -1) {
              draft[index] = { ...draft[index], ...body };
            }
          })
        );
      },
    }),

    // ✅ DELETE PRODUCT
    deleteProduct: builder.mutation<any, number>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      async onQueryStarted(id, { dispatch }) {
        if (typeof window !== "undefined") {
          const deleted = JSON.parse(localStorage.getItem("deletedIds") || "[]");
          localStorage.setItem("deletedIds", JSON.stringify([...deleted, id]));
        }

        dispatch(
          productApi.util.updateQueryData("getProducts", undefined, (draft) => {
            const index = draft.findIndex((p) => p.id === id);
            if (index !== -1) draft.splice(index, 1);
          })
        );
      },
    }),
  }),
});

// ✅ EXPORT HOOKS (IMPORTANT)
export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;