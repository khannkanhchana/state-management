"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { MoreHorizontalIcon } from "lucide-react";
import {
  useGetProductsQuery,
  useDeleteProductMutation,
} from "@/lib/features/products/productApi";

export default function ProductList() {
  const router = useRouter();
  const { data = [], isLoading } = useGetProductsQuery();
  const [deleteProduct] = useDeleteProductMutation();

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map((product) => (
          <TableRow key={product.id}>
            <TableCell>{product.title}</TableCell>
            <TableCell>${product.price}</TableCell>
            <TableCell>{product.category?.name}</TableCell>

            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost">
                    <MoreHorizontalIcon />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  {/* ✅ EDIT */}
                  <DropdownMenuItem
                    onClick={() =>
                      router.push(`/form?id=${product.id}`)
                    }
                  >
                    Edit
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  {/* ✅ DELETE */}
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}