import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { products } from "@/data/products";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="grid gap-8 p-8 md:grid-cols-2 lg:grid-cols-3">
        {products.map((products) => (
          <Card key={products.id} className="w-96 p-4">
            <h2 className="mb-2 text-2xl font-bold">{products.name}</h2>
            <p className="mb-4 text-zinc-700 dark:text-zinc-300">
              {products.description}
            </p>
            <div className="mb-4 text-lg font-semibold">${products.price}</div>
            <Link href={`/products/${products.id}`}>
              <Button>View Details</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
