import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";

const MainLayout = () => {
  return (
    <div className="bg-[#0d0d0d] min-h-screen flex flex-col items-center p-2">
      <div className="w-full lg:w-[90%] xl:w-[80%] flex flex-1 flex-col gap-4 md:gap-8 p-2">
        <Navbar />
        <Outlet />
      </div>
      <Footer />
      <CartDrawer />
    </div>
  );
};

export default MainLayout;
