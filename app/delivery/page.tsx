import courier from "../../data/courier";

export default function DeliveryPage() {
  return (
    <div className="min-h-screen p-4 bg-white">
      <header className="flex items-center justify-between">
        <h1 className="font-semibold">Delivery</h1>
      </header>

      <div className="mt-4">
        <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
          Map Placeholder
        </div>

        <div className="mt-4 text-center">
          <div className="text-sm text-gray-500">ETA</div>
          <div className="text-xl font-semibold">
            {courier.etaMinutes} minutes left
          </div>
        </div>

        <div className="mt-4 bg-white p-4 rounded-lg shadow-sm">
          <div className="font-semibold">Delivered your order</div>
          <div className="text-xs text-gray-500 mt-2">
            Your order is on the way and close to you.
          </div>
        </div>

        <div className="mt-4 bg-white p-4 rounded-lg shadow-sm flex items-center gap-3">
          <img
            src={courier.photo}
            className="w-16 h-16 object-cover rounded-full"
          />
          <div>
            <div className="font-semibold">{courier.name}</div>
            <div className="text-xs text-gray-500">{courier.role}</div>
          </div>
          <div className="ml-auto">📞</div>
        </div>
      </div>
    </div>
  );
}
