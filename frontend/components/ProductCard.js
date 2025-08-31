// frontend/components/ProductCard.js
import Image from "next/image";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="h-56 bg-gray-100 flex items-center justify-center relative">
        {/* Optimized Next.js Image */}
        <Image
          src={product.img || "/images/placeholder.png"}
          alt={product.title}
          width={300}
          height={300}
          className="object-contain max-h-48"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.title}</h3>
        <p className="text-muted-taupe mt-2">${product.price}</p>
        <div className="mt-4">
          <button className="px-4 py-2 rounded-xl bg-deep-plum text-white">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
