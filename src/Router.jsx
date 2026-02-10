import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./css/reset.css";
import "./css/global.css";
import App from "./App.jsx";
import Home from "./components/Home/Home.jsx";
import Store from "./components/Store/Store.jsx";
import FruitView from "./components/FruitSection/FruitView/FruitView.jsx";
import Bag from "./components/Bag/Bag.jsx";
import ErrorPage from "./components/ErrorPage/ErrorPage.jsx";

const Router = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/home",
          element: <Home />,
        },
        {
          path: "/store",
          element: <Store />,
        },
        {
          path: "/store/:slug",
          element: <FruitView />,
        },
        {
          path: "/bag",
          element: <Bag />,
        },
      ],
    },
  ], {
    basename: "/fruits-store-main/",
  });

  return <RouterProvider router={router} />;
};

export default Router;
