
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { getProducts } from "../services/productService";

export type ShopProduct = {
  id: number;
  image: string;
  hoverImage: string | null;
  status: string | null;
  type: string;
  title: string;
  weight: string;
  price: string;
  oldPrice: string;
  discount: string;
};

export type CartItem = ShopProduct & {
  quantity: number;
};

type ShopContextType = {
  products: ShopProduct[];
  productsLoading: boolean;
  productsError: string | null;
  cartItems: CartItem[];
  wishlistItems: ShopProduct[];
  compareItems: ShopProduct[];
  message: string;
  clearMessage: () => void;
  addToCart: (product: ShopProduct) => void;
  toggleWishlist: (product: ShopProduct) => void;
  toggleCompare: (product: ShopProduct) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
};

const ShopContext = createContext<ShopContextType | null>(null);

function getSavedData<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  // Products from Supabase
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setProductsLoading(true);
        setProductsError(null);

        const data = await getProducts();

        const formattedProducts: ShopProduct[] = data.map((product) => ({
          id: Number(product.id),
          image: product.image_url,
          hoverImage: product.hover_image_url,
          status: product.status,
          type: product.type,
          title: product.title,
          weight: product.weight,
          price: `$${Number(product.price).toFixed(2)}`,
          oldPrice: `$${Number(product.old_price).toFixed(2)}`,
          discount: product.discount,
        }));

        setProducts(formattedProducts);
      } catch (error) {
        setProductsError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        setProductsLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const initialized = localStorage.getItem("cart-initialized");

    if (initialized === "true") {
      return getSavedData("cartItems", []);
    }

    localStorage.setItem("cart-initialized", "true");
    localStorage.setItem("cartItems", JSON.stringify([]));

    return [];
  });

  // Wishlist
  const [wishlistItems, setWishlistItems] = useState<ShopProduct[]>(() =>
    getSavedData("wishlistItems", []),
  );

  // Compare
  const [compareItems, setCompareItems] = useState<ShopProduct[]>(() =>
    getSavedData("compareItems", []),
  );

  // Toast message
  const [message, setMessage] = useState("");

  const clearMessage = () => {
    setMessage("");
  };

  // Save cart
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Save wishlist
  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Save compare
  useEffect(() => {
    localStorage.setItem("compareItems", JSON.stringify(compareItems));
  }, [compareItems]);

  // Add to cart
  const addToCart = (product: ShopProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    setMessage("Product added to cart successfully");
  };

  // Toggle wishlist
  const toggleWishlist = (product: ShopProduct) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);

      return exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
    });

    setMessage(
      wishlistItems.some((item) => item.id === product.id)
        ? "Product removed from wishlist"
        : "Product added to wishlist successfully",
    );
  };

  // Toggle compare
  const toggleCompare = (product: ShopProduct) => {
    setCompareItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);

      return exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
    });

    setMessage(
      compareItems.some((item) => item.id === product.id)
        ? "Product removed from comparison"
        : "Product added to comparison successfully",
    );
  };

  // Remove from cart
  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Update quantity
  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        productsLoading,
        productsError,
        cartItems,
        wishlistItems,
        compareItems,
        message,
        clearMessage,
        addToCart,
        toggleWishlist,
        toggleCompare,
        removeFromCart,
        updateQuantity,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }

  return context;
}
