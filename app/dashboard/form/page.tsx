"use client";

import { useSearchParams } from "next/navigation";
import { ProductForm } from "@/components/form/product-form";

export default function FormPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return (
    <main className="p-6">
      <ProductForm productId={id ? Number(id) : null} />
    </main>
  );
}