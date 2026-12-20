import React from "react";
import { useContext } from "react";
import { MyShop } from "../context/MyContext";

const AddToCart = () => {

  const {setCartItems,cartItems} = useContext(MyShop)

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, (item.quantity || 1) + amount),
            }
          : item,
      ),
    );
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0,
  );

  return (
    <div className="min-h-screen rounded bg-black px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-3xl font-bold">
          Shopping Cart
          <span className="ml-2 text-gray-400 text-lg">
            ({cartItems.length} items)
          </span>
        </h1>

        {cartItems.length === 0 ? (
          <div className="rounded-xl border border-gray-800 py-20 text-center">
            <h2 className="mb-3 text-xl font-semibold">Your cart is empty</h2>
            <p className="text-gray-400">Add some products to get started!</p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Products */}
            <div className="space-y-4 lg:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-xl border border-gray-800 bg-black p-4 sm:flex-row sm:items-center"
                >
                  {/* Image */}
                  <div className="flex h-32 w-full shrink-0 items-center justify-center sm:w-32">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div>
                      <h2 className="line-clamp-2 font-semibold">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-lg font-bold">${item.price}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {/* Quantity */}
                      <div className="flex items-center gap-3 rounded-lg border border-gray-700 px-3 py-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="text-xl hover:text-gray-400"
                        >
                          -
                        </button>

                        <span>{item.quantity || 1}</span>

                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="text-xl hover:text-gray-400"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="cursor-pointer text-sm text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl border border-gray-800 p-6">
              <h2 className="mb-6 text-xl font-bold">Order Summary</h2>

              <div className="mb-4 flex justify-between text-gray-400">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="mb-6 flex justify-between text-lg font-bold">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <button className="w-full rounded-lg bg-white py-3 font-semibold text-black transition hover:bg-gray-200 cursor-pointer">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddToCart;
