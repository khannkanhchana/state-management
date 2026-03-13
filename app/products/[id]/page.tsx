"use client";

import { useParams } from "next/navigation";
import { useGetProductByIdQuery } from "@/lib/features/products/productApi";

export default function ProductDetail() {
  const { id } = useParams();
  const productId = Number(Array.isArray(id) ? id[0] : id);

  const { data: product, isLoading, error } = useGetProductByIdQuery(productId);

  if (isLoading) return <p>Loading product...</p>;
  if (error || !product) return <p>Product not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="card bg-base-100 shadow-md">
        <figure>
          <img
            src={product.images?.[0] || "https://via.placeholder.com/600x400"}
            alt={product.title}
            className="w-full h-96 object-cover"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{product.title}</h2>
          <p>{product.description}</p>
          <span className="text-lg font-bold text-primary">${product.price}</span>
          <button className="btn btn-primary mt-4">Buy Now</button>
        </div>
      </div>
    </div>
  );
}