import { products } from "@/data/products";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold">{product?.name}</h1>
        <p>{product?.description}</p>
        <p className="mt-2 font-semibold">${product?.price}</p>
      </div>
    </div>
  );
}
