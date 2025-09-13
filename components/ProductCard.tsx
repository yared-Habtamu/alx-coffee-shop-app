import React from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-xl p-3 shadow-sm">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-28 object-cover rounded-lg"
      />
      <div className="mt-2 flex items-center justify-between">
        <div>
          <div className="font-semibold text-sm">{product.name}</div>
          <div className="text-xs text-gray-500">⭐ {product.rating}</div>
        </div>
        <div className="text-right">
          <div className="font-semibold">${product.price.toFixed(2)}</div>
          <button className="mt-2 bg-coffee-500 text-white px-3 py-1 rounded-full text-sm">
            +
          </button>
        </div>
      </div>
    </div>
  );
}
