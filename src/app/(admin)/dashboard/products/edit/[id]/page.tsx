import { ProductForm } from "@/components/admin/ProductForm";
import { use } from "react";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  return <ProductForm productId={resolvedParams.id} />;
}
