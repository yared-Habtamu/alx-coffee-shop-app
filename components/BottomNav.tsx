import Link from "next/link";

export default function BottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[95%] bg-white shadow-lg rounded-2xl p-3 flex justify-around">
      <Link href="/home">Home</Link>
      <Link href="#">❤️</Link>
      <Link href="/cart">🛍️</Link>
      <Link href="#">🔔</Link>
    </nav>
  );
}
