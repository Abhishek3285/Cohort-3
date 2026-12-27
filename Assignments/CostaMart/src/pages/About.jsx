import {
  ArrowRight,
  HeartHandshake,
  Package,
  ShieldCheck,
  Star,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router";

const box = "rounded-2xl border border-white/20 bg-[#111111] p-4 md:p-6";

const stats = [
  [Package, "20K+", "Products"],
  [Users, "50K+", "Happy Customers"],
  [Star, "4.9", "Avg. Rating"],
  [Truck, "99%", "On-time Delivery"],
];

const values = [
  [
    ShieldCheck,
    "Trust",
    "Every product is checked for quality before listing.",
  ],
  [Truck, "Speed", "We work to deliver your orders when promised."],
  [HeartHandshake, "Community", "Built around real customer feedback."],
  [Star, "Quality", "No filler, no junk, just great products."],
];

const team = [["Abhishek Koshta", "Frontend Developer", "bg-red-500"]];

const About = () => (
  <div className="mx-auto w-full lg:w-[85%] xl:w-[80%] py-6 md:py-12 text-center text-white">
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-red-500">
      <Zap size={34} className="fill-black text-black" />
    </div>
    <h1 className="mt-8 font-syne text-3xl md:text-5xl font-bold">
      About <span className="text-red-500">CostaMart</span>
    </h1>
    <p className="mx-auto mt-6 max-w-2xl text-base md:text-xl text-gray-500">
      CostaMart makes online shopping fast, fair and enjoyable for everyone.
    </p>

    <div className="mt-10 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
      {stats.map(([Icon, value, label]) => (
        <div key={label} className={box}>
          <Icon className="mx-auto text-red-500" />
          <h3 className="mt-3 font-syne text-2xl font-bold">{value}</h3>
          <p className="text-sm text-gray-600">{label}</p>
        </div>
      ))}
    </div>

    <div className="mt-10 md:mt-16 rounded-3xl border border-white/20 bg-[#111111] p-6 md:p-12 text-left">
      <h2 className="font-syne text-2xl md:text-3xl font-bold">Our Story</h2>
      <p className="mt-5 text-gray-400">
        CostaMart started as a small side project to make shopping simple and
        quick.
      </p>
      <p className="mt-4 text-gray-400">
        Today we offer electronics, fashion, jewelry and everyday essentials.
      </p>
    </div>

    <h2 className="mt-10 md:mt-16 font-syne text-2xl md:text-3xl font-bold">
      What We Stand For
    </h2>
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
      {values.map(([Icon, title, text]) => (
        <div key={title} className={`${box} flex gap-4`}>
          <Icon className="shrink-0 text-red-500" />
          <div>
            <h3 className="font-syne font-bold">{title}</h3>
            <p className="mt-1 text-gray-500">{text}</p>
          </div>
        </div>
      ))}
    </div>

    <h2 className="mt-10 md:mt-16 font-syne text-2xl md:text-3xl font-bold">
      Meet the Developer
    </h2>
    <div className="mt-8 flex justify-center">
      {team.map(([name, role, color]) => (
        <div key={name} className={`${box} w-full max-w-xs`}>
          <div
            className={`${color} mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold`}
          >
            {name[0]}
          </div>
          <h3 className="mt-4 font-semibold">{name}</h3>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      ))}
    </div>

    <div className="mt-10 md:mt-16 rounded-3xl border border-red-500/30 p-6 md:p-10">
      <h2 className="font-syne text-2xl md:text-3xl font-bold">
        Ready to shop?
      </h2>
      <Link
        to="/shop"
        className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-red-500 px-6 md:px-9 py-4 font-bold"
      >
        Browse Products <ArrowRight size={18} />
      </Link>
    </div>
  </div>
);

export default About;
