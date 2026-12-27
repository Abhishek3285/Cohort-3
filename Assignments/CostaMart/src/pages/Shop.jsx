import { useContext } from "react";
import { MyStore } from "../context/MyContext";
import ProductCard from "../components/ProductCard";

const Shop = () => {
  const { products } = useContext(MyStore);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-4 md:py-10">
      {products.map((val) => {
        return <ProductCard key={val.id} product={val} />;
      })}
    </div>
  );
};

export default Shop;
