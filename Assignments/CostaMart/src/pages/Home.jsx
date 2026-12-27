import {
  ArrowRight,
  Package,
  Shield,
  ShoppingBag,
  Star,
  Tag,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router";
import { MyStore } from "../context/MyContext";

const box = "rounded-3xl border border-white/20 bg-[#111111]";

const ProductList = ({ title, icon: Icon, items }) => (
  <div className={`${box} min-w-0 p-4 md:p-7`}>
    <div className="mb-6 flex items-center justify-between">
      <h2 className="flex items-center gap-2 font-syne text-xl font-bold">
        <Icon size={20} className="text-red-500" /> {title}
      </h2>
      <Link to="/shop" className="text-sm text-red-500">
        See all →
      </Link>
    </div>
    {items.map((p) => (
      <div
        key={p.id}
        className="mb-3 flex items-center gap-3 md:gap-4 rounded-2xl border border-white/10 p-3 md:p-4"
      >
        <img
          src={p.image}
          alt={p.title}
          className="h-12 w-12 shrink-0 rounded bg-white object-contain p-1"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm">{p.title}</p>
          <p className="font-syne font-bold text-red-500">
            ${p.price.toFixed(2)}
          </p>
        </div>
        <button className="rounded-lg bg-red-500/10 p-2 text-red-500">
          <ShoppingBag size={16} />
        </button>
      </div>
    ))}
  </div>
);

const Home = () => {
  const { products, loading, cart } = useContext(MyStore);
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const cartPrice = cart.reduce((sum, item) => sum + item.price, 0);

  if (loading) return <p className="p-10 text-center text-white">Loading...</p>;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const categories = [...new Set(products.map((p) => p.category))];
  const topRated = [...products]
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 5);
  const newArrivals = products.slice(-5).reverse();

  const stats = [
    {
      icon: Package,
      value: cart.length,
      label: "Cart Items",
      text: "In your bag",
      color: "text-red-500",
    },
    {
      icon: TrendingUp,
      value: `$${cartPrice.toFixed(2)}`,
      label: "Cart Value",
      text: "Ready to checkout",
      color: "text-blue-400",
    },
    {
      icon: Star,
      value: topRated.length,
      label: "Top Products",
      text: "Highly rated",
      color: "text-yellow-400",
    },
    {
      icon: Tag,
      value: categories.length,
      label: "Categories",
      text: "To explore",
      color: "text-purple-400",
    },
  ];

  const features = [
    { icon: Zap, title: "Fast Delivery", text: "Same-day on select items" },
    { icon: Shield, title: "Secure Payments", text: "100% encrypted checkout" },
    { icon: Tag, title: "Best Prices", text: "Price-match guarantee" },
  ];

  return (
    <div className="mx-auto w-full py-4 md:py-10 text-white">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-8 rounded-3xl border border-white/20 bg-[#111111] bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px)] bg-size-[50px_50px] p-6 md:p-10 lg:p-14">
        <div>
          <p className="uppercase tracking-widest text-red-500">
            {greeting} 👋
          </p>
          <h1 className="mt-3 font-syne text-3xl md:text-5xl font-bold wrap-break-word">
            Welcome back,
            <br />
            <span className="text-red-500">{user?.name}!</span>
          </h1>
          <p className="mt-5 max-w-lg text-gray-500">
            Discover today's picks across electronics, fashion and more.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/shop"
              className="flex items-center justify-center gap-2 rounded-2xl bg-red-500 px-7 py-4 font-semibold"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link
              to="/shop"
              className="rounded-2xl border border-white/10 px-7 py-4 text-center text-gray-300"
            >
              View All Products
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:flex md:w-48 md:shrink-0 md:flex-col gap-4 text-center">
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 py-5 md:py-7">
            <h2 className="font-syne text-3xl font-bold text-red-500">
              {products.length}+
            </h2>
            <p className="text-sm text-gray-500">Products Available</p>
          </div>
          <div className="rounded-2xl border border-white/20 py-5">
            <h2 className="font-syne text-2xl font-bold">Free</h2>
            <p className="text-sm text-gray-500">Delivery on ₹999+</p>
          </div>
        </div>
      </section>

      <section className="mt-8 md:mt-12 grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-5">
        {stats.map(({ icon: Icon, value, label, text, color }) => (
          <div
            key={label}
            className={`${box} flex flex-col sm:flex-row gap-3 md:gap-4 p-4 md:p-7`}
          >
            <Icon size={28} className={`${color} shrink-0`} />
            <div>
              <h3 className="font-syne text-xl md:text-2xl font-bold">
                {value}
              </h3>
              <p className="text-gray-400">{label}</p>
              <p className="text-sm text-gray-600">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="mt-8 md:mt-12 flex items-center justify-between gap-3">
        <h2 className="font-syne text-xl md:text-2xl font-bold">
          Shop by Category
        </h2>
        <Link to="/shop" className="shrink-0 text-red-500">
          View All →
        </Link>
      </div>
      <section className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {categories.map((c) => (
          <Link
            key={c}
            to="/shop"
            className="rounded-2xl bg-white p-4 md:p-6 text-center text-gray-800"
          >
            <p className="text-4xl">{c === "electronics" ? "💻" : "📦"}</p>
            <p className="mt-3 font-semibold capitalize">{c}</p>
            <p className="text-sm text-gray-400">
              {products.filter((p) => p.category === c).length} items
            </p>
          </Link>
        ))}
      </section>

      <section className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-7">
        <ProductList title="Top Rated" icon={Star} items={topRated} />
        <ProductList title="New Arrivals" icon={Zap} items={newArrivals} />
      </section>

      <section className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className={`${box} flex items-center gap-4 p-5 md:p-6`}
          >
            <Icon className="shrink-0 text-red-500" />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-gray-600">{text}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
