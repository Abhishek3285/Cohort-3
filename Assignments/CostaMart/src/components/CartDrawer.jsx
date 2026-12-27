import { useContext } from "react";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { MyStore } from "../context/MyContext";


const CartDrawer = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, clearCart } =
    useContext(MyStore);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        />
      )}

      <aside
        className={`fixed top-0 right-0 z-50 flex h-screen w-full max-w-md flex-col bg-[#111111] text-white transition-transform duration-300 ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-white/20 p-6">
          <h2 className="flex items-center gap-3 font-syne text-xl font-bold">
            <ShoppingBag className="text-red-500" /> Cart
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs text-red-500">
              {cart.length} items
            </span>
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="cursor-pointer"
          >
            <X />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 && (
            <p className="text-center text-gray-500">Your cart is empty</p>
          )}

          {cart.map((item) => (
            <div
              key={item.id}
              className="mb-4 flex gap-4 rounded-2xl border border-white/20 p-4"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-20 w-20 rounded-xl bg-white object-contain p-2"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate">{item.title}</p>
                <p className="font-syne font-bold text-red-500">
                  ${item.price.toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="cursor-pointer self-end text-red-500"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="border-t border-white/20 p-6">
          <div className="mb-5 flex justify-between">
            <span className="text-gray-400">Total</span>
            <span className="font-syne text-2xl font-bold">
              ${total.toFixed(2)}
            </span>
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 py-4 font-syne font-bold hover:bg-red-400 hover:cursor-pointer">
            Checkout <ArrowRight size={18} />
          </button>
          <button
            onClick={clearCart}
            className="mt-4 w-full cursor-pointer text-sm text-gray-500"
          >
            Clear cart
          </button>
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;
