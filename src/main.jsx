import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import FetchData from "./componentsForSteam/FetchData.jsx";
import SingleGamePage from "./componentsForSteam/SingleGamePage.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
const router = createBrowserRouter([
  {
    path: "/",
    element: <FetchData></FetchData>,
  },
  {
    path: "/games/:id",
    element: <SingleGamePage></SingleGamePage>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
