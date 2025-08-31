import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm py-4">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-deep-plum text-xl font-playfair">
          Covered & Concealed
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-muted-taupe">
            Home
          </Link>
          <Link href="/store" className="text-muted-taupe">
            Store
          </Link>
          <Link href="/blog" className="text-muted-taupe">
            Blog
          </Link>
          <Link href="/cart" className="px-3 py-2 border rounded-lg">
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
}
