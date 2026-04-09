"use client";

import { useParams } from "next/navigation";
import { useGetProductByIdQuery } from "@/lib/features/products/productApi";

export default function ProductDetail() {
  const params = useParams();
  const id = params?.id as string;

  const { data: product, isLoading, error } = useGetProductByIdQuery(id);

  if (isLoading) return <p>Loading...</p>;
  if (error || !product) return <p>Error loading product</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>

      <img
        src={product.images?.[0]}
        alt={product.title}
        className="w-80 h-80 object-cover mb-4"
      />

      <p className="mb-2">{product.description}</p>
      <p className="font-bold text-lg">${product.price}</p>
    </div>
  );
}