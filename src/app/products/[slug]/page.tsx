import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { PRODUCTS } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} | Aurelia Label Studio Template`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PRODUCTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const product = PRODUCTS[index];
  const prevProduct = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(index + 1) % PRODUCTS.length];
  const related = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 5);

  return (
    <ProductDetailClient
      product={product}
      prevProduct={prevProduct}
      nextProduct={nextProduct}
      related={related}
    />
  );
}
