"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdateProductMutation } from "@/lib/features/products/productApi";

interface ProductEditFormProps {
  product?: any;
  onSuccess: () => void;
}

export function ProductEditForm({ product, onSuccess }: ProductEditFormProps) {
  const [updateProduct, { isLoading }] = useUpdateProductMutation();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: product?.title || "",
      price: product?.price || 0,
      description: product?.description || "",
      category: product?.category || "",
      image: product?.image || "",
    },
  });

  useEffect(() => {
    if (product) {
      reset({
        title: product.title || "",
        price: product.price || 0,
        description: product.description || "",
        category: product.category || "",
        image: product.image || "",
      });
    }
  }, [product, reset]);

  const onSubmit = async (data: any) => {
    try {
      await updateProduct({ id: product.id, ...data }).unwrap();
      toast.success("Product updated successfully!");
      onSuccess();
    } catch (error) {
      console.error("Failed to update product:", error);
      toast.error("Failed to update product.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title", { required: true })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="price">Price</Label>
        <Input
          id="price"
          type="number"
          step="0.01"
          {...register("price", { required: true, valueAsNumber: true })}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Input id="category" {...register("category")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Input id="description" {...register("description")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="image">Image URL</Label>
        <Input id="image" {...register("image")} />
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Saving…" : "Update Product"}
      </Button>
    </form>
  );
}