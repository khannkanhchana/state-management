"use client"

import { useGetProductsQuery } from "@/lib/features/products/productApi"

export default function ProductCard() {

    const {data,isLoading} = useGetProductsQuery()
    console.log('Data from RTK', data)
    return(
        <h1>Product Card Query: </h1>
    )
}