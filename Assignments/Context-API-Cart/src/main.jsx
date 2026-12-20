import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { MyShopProvider } from "./context/MyContext.jsx";

createRoot(document.getElementById("root")).render(
  <MyShopProvider>
    <App/>
  </MyShopProvider>
);
