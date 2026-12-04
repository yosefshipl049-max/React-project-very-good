
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import {
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import Pending from "./common/Pending";
import Error from "./common/Error";
import { supabase } from "./lib/supabase";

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
const Register = lazy(() => import("./common/Register"));
const CustomerLogin = lazy(() => import("./common/CustomerLogin"));

function ProtectedRoute({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function checkSession() {
      const { data } = await supabase.auth.getSession();

      if (mounted) {
        setIsAuthenticated(Boolean(data.session));
        setLoading(false);
      }
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setIsAuthenticated(Boolean(session));
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) return <Pending />;

  if (!isAuthenticated) {
    return <Navigate to="/customer-login" replace />;
  }

  return children;
}

export default function App() {
  const router = createBrowserRouter([
    // Authentication Pages
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/customer-login",
      element: <CustomerLogin />,
    },
    {
      path: "/login",
      element: <Login />,
    },

    // Main Layout
    {
      path: "/",
      element: <Layout />,
      errorElement: <Error />,

      children: [
        // Public Home
        { index: true, element: <Home /> },
        { path: "home/:style", element: <Home /> },

        // Public Categories
        { path: "categoris", element: <Categoris /> },
        { path: "categoris/:category", element: <Categoris /> },
        { path: "category/:category", element: <Categoris /> },

        // Public Products
        { path: "products", element: <Products /> },
        { path: "products/:filter", element: <Products /> },
        { path: "product/:id", element: <ProductDetails /> },

        // Public Blog
        { path: "blog", element: <Blog /> },
        { path: "blog/:section", element: <Blog /> },

        // Public Pages
        { path: "pages", element: <Pages /> },
        { path: "pages/:section", element: <Pages /> },

        // Public Offers
        { path: "offers", element: <Offers /> },
        { path: "offers/:offer", element: <Offers /> },

        // Common Pages
        { path: "help", element: <Help /> },
        { path: "track", element: <Track /> },
        { path: "english", element: <English /> },
        { path: "dollar", element: <Dollar /> },

        // Protected Shopping Pages
        {
          path: "cart",
          element: (
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          ),
        },
        {
          path: "wishlist",
          element: (
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          ),
        },
        {
          path: "compare",
          element: (
            <ProtectedRoute>
              <Compare />
            </ProtectedRoute>
          ),
        },
        {
          path: "checkout",
          element: (
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          ),
        },

        // Protected Admin
        {
          path: "admin",
          element: (
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          ),
        },
      ],
    },
  ]);

  return (
    <Suspense fallback={<Pending />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
