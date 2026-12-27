import { ShoppingCart, Star } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router";
import { MyStore } from "../context/MyContext";

const ProductCard = ({ product }) => {
  const rating = Math.round(product.rating.rate);
  const { cart, addToCart } = useContext(MyStore);
  const isAdded = cart.some((item) => item.id === product.id);
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111111] cursor-pointer transition hover:-translate-y-1 hover:border-red-500/50">
      {/* image */}
      <div className="relative h-60 md:h-72 bg-white p-6 pt-12 md:p-8 md:pt-12">
        <Link to={`/product/${product.id}`} className="block h-full">
          <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold capitalize text-white">
            {product.category}
          </span>
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </Link>
      </div>

      {/* details */}
      <div className="flex flex-1 flex-col p-4 md:p-5">
        <p className="text-xs capitalize tracking-wide text-[#686868]">
          {product.category}
        </p>
        <Link to={`/product/${product.id}`}>
          <h2 className="mt-2 min-h-12 line-clamp-2 font-medium text-gray-200">
            {product.title}
          </h2>
        </Link>

        <div className="mt-2 flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={13}
              className={
                star <= rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-700 text-gray-700"
              }
            />
          ))}
          <span className="ml-1 text-xs text-[#686868]">
            ({product.rating.count})
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-4">
          <p className="font-syne text-xl font-bold text-red-500">
            ${product.price.toFixed(2)}
          </p>
          <button
            onClick={() => addToCart(product)}
            disabled={isAdded}
            className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-red-400"
          >
            <ShoppingCart size={15} />
            {isAdded ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
