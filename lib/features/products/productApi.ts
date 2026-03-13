import { ProductResponse } from "@/lib/types/product-type";
import { fakeApi } from "../api/api";

export const productApi = fakeApi.injectEndpoints({
  endpoints: (builder) => ({
    // Fetch all products
    getProducts: builder.query<ProductResponse[], void>({
      query: () => "/products",
      providesTags: ["products"],
    }),

    // Fetch single product by ID
    getProductById: builder.query<ProductResponse, number>({
      query: (id) => `/products/${id}`,
      providesTags: ["products"],
    }),

    // Add new product
    addProducts: builder.mutation({
      query: (newProduct) => ({
        url: "/products",
        method: "POST",
        body: newProduct,
      }),
      invalidatesTags: ["products"],
    }),
  }),
});

// Export hooks
export const {
  useGetProductsQuery,
  useGetProductByIdQuery,  // ✅ add this
  useAddProductsMutation,
} = productApi;