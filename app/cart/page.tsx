import Link from "next/link";
import products from "../../data/products";

export default function CartPage() {
  return (
    <div className="min-h-screen p-4 bg-white">
      <header className="flex items-center justify-between">
        <h1 className="font-semibold">My Cart</h1>
      </header>

      <div className="mt-4 space-y-3">
        {products.slice(0, 2).map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <img src={p.image} className="w-16 h-16 object-cover rounded" />
              <div>
                <div className="font-semibold">{p.name}</div>
                <div className="text-xs text-gray-500">Size: M</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold">${p.price.toFixed(2)}</div>
              <div className="mt-2 flex items-center gap-2">
                <button className="px-2 bg-gray-200 rounded">-</button>
                <div>1</div>
                <button className="px-2 bg-gray-200 rounded">+</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white rounded-lg shadow-sm">
        <div className="flex justify-between">
          <div>Subtotal</div>
          <div className="font-semibold">$7.50</div>
        </div>
        <div className="mt-4">
          <Link
            href="/order"
            className="block bg-coffee-500 text-white text-center py-3 rounded-full"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
