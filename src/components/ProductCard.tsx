import React from "react";
import { ShoppingCart } from "lucide-react";
import { Product } from "../data";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isTopPick = product.badge === "Top Pick";

  return (
    <a 
      href={product.link}
      target="_blank"
      rel="noopener noreferrer"
      id={product.id}
      className={`group flex flex-col outline-none focus:ring-4 focus:ring-blue-500 bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 border ${
      isTopPick ? 'border-2 border-orange-400/80 shadow-orange-100' : 'border-gray-200 hover:border-gray-300'
    }`}>
      {/* Image Area */}
      <div className="relative aspect-square bg-white flex items-center justify-center p-8 lg:p-12 border-b border-gray-100 overflow-hidden">
        {/* Placeholder rendering for IMAGE_URL */}
        {product.image === "IMAGE_URL" ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 rounded-xl text-gray-400 font-medium text-sm">
            <span>IMAGE_URL</span>
            <span className="text-xs font-normal mt-1">(Replace with real URL)</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-in-out will-change-transform"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Badges */}
        {product.badge && (
          <div className="absolute top-5 left-5 flex flex-col gap-2 z-10">
            <span
              className={`text-[11px] uppercase tracking-[0.15em] font-extrabold px-4 py-2 rounded-full shadow-md text-white ${
                product.badge === "Top Pick"
                  ? "bg-gradient-to-r from-orange-500 to-amber-500"
                  : product.badge === "Best Seller"
                  ? "bg-zinc-900"
                  : "bg-blue-600"
              }`}
            >
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-1 p-8">
        <h3 className="font-bold text-xl text-slate-900 leading-snug mb-2 line-clamp-2">
          {product.title}
        </h3>
        
        <div className="text-sm font-semibold text-amber-500 mb-3 flex items-center gap-1">
          {product.rating}
        </div>

        <p className="text-sm font-semibold text-blue-600 mb-3">
          {product.benefit}
        </p>

        <p className="text-base text-slate-600 leading-relaxed mb-8 line-clamp-3 flex-1 break-words">
          {product.description}
        </p>

        {/* Price & Action */}
        <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
          <div className="text-3xl font-extrabold text-slate-900">{product.price}</div>
          
          <div className="flex flex-col gap-1.5">
            <div
              className="w-full flex items-center justify-center gap-2 bg-slate-900 group-hover:bg-blue-600 text-white text-lg font-bold py-4 px-6 rounded-2xl transform transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-lg group-hover:shadow-blue-500/25 active:scale-[0.98]"
            >
              <ShoppingCart className="w-5 h-5" />
              Check Price on Amazon
            </div>
            {product.urgency && (
              <p className="text-xs text-red-500 text-center font-bold mt-1">
                {product.urgency}
              </p>
            )}
            <p className="text-[11px] text-slate-400 text-center font-medium mt-1 uppercase tracking-wider">
              Limited time deal
            </p>
          </div>
        </div>
      </div>
    </a>
  );
};

export default ProductCard;
