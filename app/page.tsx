import Link from "next/link";

export default function Onboarding() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-between bg-[url('/coffee-bg.jpg')] bg-cover bg-center text-white">
      <div className="w-full status-bar-placeholder">
        <span className="opacity-60">9:41</span>
        <span className="opacity-60">🔋</span>
      </div>

      <section className="p-6 text-center mt-20">
        <h1 className="text-2xl font-bold">
          Fall in Love with Coffee in Blissful Delight!
        </h1>
        <p className="mt-4 text-sm max-w-md mx-auto">
          Welcome to our cozy coffee corner, where every cup is a delightful for
          you.
        </p>
        <Link
          href="/home"
          className="inline-block mt-8 bg-coffee-500 text-white px-6 py-3 rounded-full shadow-lg"
        >
          Get Started
        </Link>
      </section>

      <div className="mb-8 text-xs opacity-80">Swipe up to explore</div>
    </main>
  );
}
