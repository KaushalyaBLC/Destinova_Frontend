import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "bootstrap/dist/css/bootstrap.min.css";
import "aos/dist/aos.css";

import HomePage from "./pages/HomePage.jsx";
import NovaPage from "./pages/NovaPage.jsx";
import NovaForm from "./pages/NovaForm.jsx";
import CareerVision from "./pages/CareerVision.jsx";
import Industry from "./components/Industry.jsx";
import ClusterPage from "./pages/ClusterPage.jsx";
import WisdomGateway from "./pages/WisdomGateway.jsx";
import CareerResult from "./pages/CareerResult.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/meet-nova", element: <NovaPage /> },
  { path: "/meet-nova/form", element: <NovaForm /> },
  { path: "/career-vision", element: <CareerVision /> },
  { path: "/career-vision/:industry", element: <Industry /> },
  { path: "/career-vision/industry/:cluster", element: <ClusterPage /> },
  { path: "/career-vision/career/:career", element: <CareerResult /> },
  { path: "/wisdom-gateway", element: <WisdomGateway /> },
  { path: "*", element: <NotFound /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <RouterProvider router={router} />
  </HelmetProvider>
);
