import ProductOverView from "@/components/ProductOverView";
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";

type ProductProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name, 
    description: product.description,
  };
}

async function ProductDetails({ params }: ProductProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex justify-center border border-gray-500">
      <ProductOverView key={product.id} product={product} />
    </div>
  );
}

export default function ProductPage({ params }: ProductProps) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
