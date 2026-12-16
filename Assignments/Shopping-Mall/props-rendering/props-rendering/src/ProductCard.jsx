const ProductCard = ({product,cart,del}) => {
  // console.log(product)
  return (
    <div className="border-2 rounded p-2 flex flex-col gap-4">
      <div className="w-50">
        <img className="rounded h-40" src={product.image} alt="" />
      </div>
      <div>
        <h1 className="text-md font-bold">{product.title.substring(0, 10)}</h1>
        <p className="text-xs font-semibold">{product.category}</p>
      </div>
      <div className="flex justify-between">
        <p className="text-xs font-semibold">{product.price}$</p>
        <p className="text-xs font-semibold">rating {product.rating.rate}</p>
      </div>
      <div className="flex justify-between">
        <button
          onClick={() => {
            cart();
          }}
          className="hover:bg-green-800 hover:text-white rounded-lg border-2 cursor-pointer text-s font-semibold p-1"
        >
          Add to cart
        </button>
        <button
          onClick={() => {
            del(product.id);
          }}
          className="hover:bg-green-800 hover:text-white rounded-lg border-2 cursor-pointer text-s font-semibold p-1"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
