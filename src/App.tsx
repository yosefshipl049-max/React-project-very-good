
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense } from "react";

import Pending from "./common/Pending";
import Error from "./common/Error";

import "./App.css";

const Layout = lazy(() => import("./Layout"));
const Home = lazy(() => import("./routes/Home"));
const Categoris = lazy(() => import("./routes/Categoris"));
const Products = lazy(() => import("./routes/products"));
const Pages = lazy(() => import("./routes/Pages"));
const Offers = lazy(() => import("./routes/Offers"));
const Blog = lazy(() => import("./routes/Blog"));
const Admin = lazy(() => import("./routes/Admin"));

const Cart = lazy(() => import("./routes/Cart"));
const Wishlist = lazy(() => import("./routes/Wishlist"));
const Compare = lazy(() => import("./routes/Compare"));
const ProductDetails = lazy(() => import("./routes/ProductDetails"));
const Checkout = lazy(() => import("./routes/Checkout"));

const Help = lazy(() => import("./common/Help"));
const Track = lazy(() => import("./common/Track"));
const English = lazy(() => import("./common/English"));
const Dollar = lazy(() => import("./common/Dollar"));
const Login = lazy(() => import("./common/Login"));

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <Error />,

      children: [
        // Home
        { index: true, element: <Home /> },
        { path: "home/:style", element: <Home /> },

        // Categories
        { path: "categoris", element: <Categoris /> },
        { path: "categoris/:category", element: <Categoris /> },
        { path: "category/:category", element: <Categoris /> },

        // Products
        { path: "products", element: <Products /> },
        { path: "products/:filter", element: <Products /> },
        { path: "product/:id", element: <ProductDetails /> },

        // Blog
        { path: "blog", element: <Blog /> },
        { path: "blog/:section", element: <Blog /> },

        // Pages
        { path: "pages", element: <Pages /> },
        { path: "pages/:section", element: <Pages /> },

        // Offers
        { path: "offers", element: <Offers /> },
        { path: "offers/:offer", element: <Offers /> },

        // Admin
        { path: "admin", element: <Admin /> },

        // Common Pages
        { path: "help", element: <Help /> },
        { path: "track", element: <Track /> },
        { path: "english", element: <English /> },
        { path: "dollar", element: <Dollar /> },
        { path: "login", element: <Login /> },

        // Location
        { path: "location/:city", element: <Home /> },

        // Shopping
        { path: "cart", element: <Cart /> },
        { path: "wishlist", element: <Wishlist /> },
        { path: "compare", element: <Compare /> },
        { path: "checkout", element: <Checkout /> },
      ],
    },
  ]);

  return (
    <Suspense fallback={<Pending />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
