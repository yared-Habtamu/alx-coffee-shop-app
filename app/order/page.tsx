import Link from "next/link";
import addresses from "../../data/addresses";

export default function OrderPage() {
  return (
    <div className="min-h-screen p-4 bg-white">
      <header className="flex items-center justify-between">
        <Link href="/cart">←</Link>
        <h1 className="font-semibold">Order</h1>
        <div />
      </header>

      <div className="mt-4">
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-coffee-500 text-white rounded-full">
            Deliver
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-full">
            Pick Up
          </button>
        </div>

        <div className="mt-4 bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between">
            <div>
              <div className="text-xs text-gray-500">Deliver to</div>
              <div className="font-semibold">{addresses[0].details}</div>
            </div>
            <button className="text-sm text-coffee-700">Edit Address</button>
          </div>

          <textarea
            placeholder="Add note"
            className="mt-3 w-full p-2 rounded"
          />
        </div>

        <div className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex justify-between">
            <div>1 Item</div>
            <div>$3.50</div>
          </div>
          <div className="mt-2 text-sm text-gray-500">
            1 Discount is Applies
          </div>
        </div>

        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between">
            <div>Price</div>
            <div>$3.50</div>
          </div>
          <div className="flex justify-between mt-2">
            <div>Delivery Fee</div>
            <div>$0.50</div>
          </div>
          <div className="flex justify-between mt-3 font-semibold text-lg">
            <div>Total</div>
            <div>$3.00</div>
          </div>
        </div>

        <div className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <div className="font-semibold">Cash/Wallet</div>
              <div className="text-xs text-gray-500">Balance $5.53</div>
            </div>
            <div>◉</div>
          </div>
        </div>

        <Link
          href="/delivery"
          className="block mt-6 bg-coffee-500 text-white text-center py-3 rounded-full"
        >
          Order
        </Link>
      </div>
    </div>
  );
}
