"use client";

import { useGetProductsQuery } from "@/lib/features/products/productApi";
// import { useGetProductsQuery } from "@/lib/features/products/productApi";
import Link from "next/link";

export default function ProductList() {
  const { data: products, isLoading, error } = useGetProductsQuery();

  if (isLoading) return <p>Loading products...</p>;
  if (error || !products) return <p>Error loading products</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {products.map((product: any) => (
        <div key={product.id} className="card bg-base-100 shadow-md hover:shadow-lg">
          <figure>
            <img
              src={product.images?.[0] || "https://via.placeholder.com/300"}
              alt={product.title}
              className="w-full h-64 object-cover"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{product.title}</h2>
            <p className="text-gray-600 truncate">{product.description}</p>
            <p className="font-semibold mt-2">${product.price}</p>
            <div className="card-actions justify-end">
              <Link href={`/products/${product.id}`}>
                <button className="btn btn-primary btn-sm">View</button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}