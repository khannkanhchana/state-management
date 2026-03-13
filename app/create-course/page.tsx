"use client"

import { useState } from "react"
import { useAddProductsMutation } from "@/lib/features/products/productApi"

export default function ProductFormPage() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState<number | "">("")
  const [image, setImage] = useState("")

  const [addProduct, { isLoading, isSuccess, isError }] = useAddProductsMutation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title || !description || !price || !image) {
      alert("Please fill all fields")
      return
    }

    const newProduct = {
      title,
      price: Number(price),
      description,
      categoryId: 1,
      images: [image],
    }

    try {
      await addProduct(newProduct).unwrap()
      alert("Product added successfully!")
      setTitle("")
      setDescription("")
      setPrice("")
      setImage("")
    } catch (err: any) {
      console.error(err)
      alert(
        "Failed to add product: " +
          (err?.data?.message
            ? Array.isArray(err.data.message)
              ? err.data.message.join(", ")
              : err.data.message
            : err.message)
      )
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white border border-gray-200 shadow-md rounded-lg p-6 space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Add New Product
        </h1>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Product title"
            className="input input-bordered w-full border-gray-300 focus:border-primary focus:ring focus:ring-primary/30"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Product description"
            className="textarea textarea-bordered w-full border-gray-300 focus:border-primary focus:ring focus:ring-primary/30"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.valueAsNumber)}
            placeholder="Product price"
            className="input input-bordered w-full border-gray-300 focus:border-primary focus:ring focus:ring-primary/30"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Image URL</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="input input-bordered w-full border-gray-300 focus:border-primary focus:ring focus:ring-primary/30"
          />
        </div>

        <button
          type="submit"
          className={`btn btn-primary w-full ${isLoading ? "loading" : ""}`}
        >
          Add Product
        </button>

        {isSuccess && (
          <p className="text-green-600 text-center mt-2">
            Product added successfully!
          </p>
        )}
        {isError && (
          <p className="text-red-600 text-center mt-2">
            Failed to add product.
          </p>
        )}
      </form>
    </div>
  )
}
