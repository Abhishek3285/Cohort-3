import { useContext } from "react";
import { useParams, Link } from "react-router";
import { MyStore } from "../context/MyContext";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading, cart, addToCart } = useContext(MyStore);
  if (loading) return <p className="text-white">Loading...</p>;

  const product = products.find((item) => item.id === Number(id));
  if (!product) return <p className="text-white">Product not found</p>;

  const isAdded = cart.some((item) => item.id === product.id);

  return (
    <div className="mx-auto w-full py-4 md:py-10 text-white">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-red-500"
      >
        <ArrowLeft size={18} /> Back to Shop
      </Link>

      <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
        <div className="h-80 md:h-125 rounded-3xl bg-white p-6 md:p-12">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-col items-start gap-4 md:gap-5">
          <span className="rounded-full bg-red-500/10 px-4 py-1 text-sm capitalize text-red-500">
            {product.category}
          </span>
          <h1 className="font-syne text-2xl lg:text-4xl font-bold">
            {product.title}
          </h1>
          <p className="flex items-center gap-2 text-gray-400">
            <Star size={18} className="fill-yellow-400 text-yellow-400" />
            {product.rating.rate} ({product.rating.count} reviews)
          </p>
          <p className="font-syne text-3xl md:text-4xl font-bold text-red-500">
            ${product.price.toFixed(2)}
          </p>
          <p className="leading-7 text-gray-500">{product.description}</p>
          <button
            onClick={() => addToCart(product)}
            className="flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-2xl bg-red-500 px-8 py-4 font-semibold hover:bg-red-400"
          >
            <ShoppingCart size={18} />
            {isAdded ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
