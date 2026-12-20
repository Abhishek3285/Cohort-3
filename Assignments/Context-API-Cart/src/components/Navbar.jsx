import { useContext } from "react";
import { MyShop } from "../context/MyContext";

const Navbar = () => {

  const { setIsAddToCart } = useContext(MyShop);

  return (
    <div className="bg-black flex justify-between p-4 items-center rounded">
      <div className="cursor-pointer text-xl">logo</div>
      <div className="flex gap-10 ">
        <p onClick={() => setIsAddToCart(false)} className="cursor-pointer text-xl">
          Home
        </p>
        <p
          onClick={() => setIsAddToCart(true)}
          className="cursor-pointer text-xl"
        >
          Cart
        </p>
      </div>
      <button className="cursor-pointer text-xl">Login</button>
    </div>
  );
};

export default Navbar;
