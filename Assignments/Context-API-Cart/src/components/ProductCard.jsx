import { useContext } from "react";
import { MyShop } from "../context/MyContext";

const ProductCard = ({ product }) => {

  const { setCartItems } = useContext(MyShop);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-800 bg-black text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="flex h-56 items-center justify-center bg-black p-5">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4">
        <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
          {product.category}
        </span>

        <h2 className="mb-2 min-h-12 line-clamp-2 text-sm font-semibold text-white">
          {product.title}
        </h2>

        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-gray-300">
          {product.description}
        </p>

        <div className=" py-4  flex justify-between items-center gap-2 text-sm">
          <p className=" text-xl font-bold text-white">${product.price}</p>
          <span className="text-yellow-400">★ {product.rating.rate}</span>
        </div>

        <button
          // onClick={() => addToCart(product)}
          onClick={() => setCartItems((prev) => [...prev, product])}
          className="cursor-pointer mt-auto w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-gray-200"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
