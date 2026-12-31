import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/syne/400.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { ContextProvider } from "./context/MyContext.jsx";
import "./index.css";
import AppRoutes from "./routes/AppRoutes.jsx";

createRoot(document.getElementById("root")).render(
    <ContextProvider>
      <AppRoutes />
    </ContextProvider>
);
