import products from "../../../data/products";
import Link from "next/link";

export default function ItemDetail({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id) || products[0];

  return (
    <div className="min-h-screen p-4 bg-white">
      <header className="flex items-center justify-between">
        <Link href="/home">←</Link>
        <h1 className="font-semibold">Detail</h1>
        <div>♡</div>
      </header>

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-60 object-cover rounded-xl mt-4"
      />

      <div className="mt-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-bold">{product.name}</h2>
            <div className="text-xs text-gray-500">
              {product.type} • ⭐ {product.rating} (200)
            </div>
          </div>
          <div className="text-xl font-semibold">
            ${product.price.toFixed(2)}
          </div>
        </div>

        <p className="mt-3 text-sm text-gray-600">
          A delicious coffee to brighten your day.{" "}
          <span className="text-coffee-700">Read More</span>
        </p>

        <div className="mt-4 flex gap-3">
          <button className="px-4 py-2 bg-gray-100 rounded-full">S</button>
          <button className="px-4 py-2 bg-gray-200 rounded-full">M</button>
          <button className="px-4 py-2 bg-gray-100 rounded-full">L</button>
        </div>

        <Link
          href="/order"
          className="block mt-6 bg-coffee-500 text-white text-center py-3 rounded-full"
        >
          Buy Now
        </Link>
      </div>
    </div>
  );
}
