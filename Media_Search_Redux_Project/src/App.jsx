import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import CollectionPages from "./pages/CollectionPages";
import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <div className=" min-h-screen text-white bg-gray-950 flex flex-col ">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collection" element={<CollectionPages />} />
        </Routes>
        <ToastContainer />
      </main>
      <Footer />
    </div>
  );
};

export default App;
