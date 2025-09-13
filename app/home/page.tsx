import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import BottomNav from "../../components/BottomNav";
import products from "../../data/products";

export default function HomePage() {
  return (
    <div className="min-h-screen pb-24 bg-gray-50">
      <header className="p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-500">Location</div>
          <div className="font-semibold">Addis Ababa, Ethiopia</div>
        </div>
        <div className="flex items-center gap-3">
          <input
            placeholder="Search"
            className="px-3 py-2 rounded-xl bg-white shadow-sm text-sm"
          />
          <button className="p-2 bg-white rounded-xl shadow-sm">⚙️</button>
        </div>
      </header>

      <div className="px-4">
        <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-yellow-100 to-orange-100 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Promo</div>
            <div className="text-xs text-gray-600">
              Special discount for new users
            </div>
          </div>
          <img
            src="/promo-coffee.png"
            alt="promo"
            className="w-20 h-20 object-cover"
          />
        </div>

        <div className="mt-4 flex space-x-3 overflow-x-auto pb-3">
          {["All Coffee", "Machiato", "Latte", "Americano"].map((c) => (
            <button
              key={c}
              className="px-4 py-2 bg-white rounded-full shadow-sm text-sm whitespace-nowrap"
            >
              {c}
            </button>
          ))}
        </div>

        <h2 className="mt-4 font-semibold">Popular</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {products.slice(0, 6).map((p) => (
            <Link key={p.id} href={`/item/${p.id}`} className="block">
              <ProductCard product={p} />
            </Link>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
