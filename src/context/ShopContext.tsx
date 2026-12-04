
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { getProducts } from "../services/productService";
import { supabase } from "../lib/supabase";

export type ShopProduct = {
  id: number;
  image: string;
  hoverImage: string | null;
  status: string | null;
  type: string;
  category: string | null;
  title: string;
  weight: string;
  price: string;
  oldPrice: string;
  discount: string;
};

export type CartItem = ShopProduct & {
  quantity: number;
};

type SavedItem = {
  product_id: number;
  item_type: "cart" | "wishlist" | "compare";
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
  clearCart: () => Promise<boolean>;
};

const ShopContext = createContext<ShopContextType | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  // Products
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  // Current customer
  const [userId, setUserId] = useState<string | null>(null);

  // Customer data
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistItems, setWishlistItems] = useState<ShopProduct[]>([]);
  const [compareItems, setCompareItems] = useState<ShopProduct[]>([]);

  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [savedOwnerId, setSavedOwnerId] = useState<string | null>(null);
  const [itemsLoading, setItemsLoading] = useState(true);

  // Message
  const [message, setMessage] = useState("");

  const clearMessage = () => {
    setMessage("");
  };

  // Load current session and listen to authentication changes
  useEffect(() => {
    let active = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      setUserId(session?.user.id ?? null);
    });

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!active) return;

      if (error) {
        console.error("Session loading error:", error.message);
        setUserId(null);
        return;
      }

      setUserId(data.session?.user.id ?? null);
    }

    void loadSession();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Fetch products from Supabase
  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        setProductsLoading(true);
        setProductsError(null);

        const data = await getProducts();

        if (!active) return;

        const formattedProducts: ShopProduct[] = data.map((product) => ({
          id: Number(product.id),
          image: product.image_url,
          hoverImage: product.hover_image_url,
          status: product.status,
          type: product.type,
          category: product.category ?? null,
          title: product.title,
          weight: product.weight,
          price: `$${Number(product.price).toFixed(2)}`,
          oldPrice: `$${Number(product.old_price).toFixed(2)}`,
          discount: product.discount,
        }));

        setProducts(formattedProducts);
      } catch (error) {
        if (!active) return;

        setProductsError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        if (active) {
          setProductsLoading(false);
        }
      }
    }

    void fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  // Load only the current customer's items
  useEffect(() => {
    let active = true;

    if (!userId) {
      setCartItems([]);
      setWishlistItems([]);
      setCompareItems([]);
      setSavedItems([]);
      setSavedOwnerId(null);
      setItemsLoading(false);

      return;
    }

    // Clear previous customer's data immediately
    setCartItems([]);
    setWishlistItems([]);
    setCompareItems([]);
    setSavedItems([]);
    setSavedOwnerId(null);
    setItemsLoading(true);

    async function fetchCustomerItems() {
      const { data, error } = await supabase
        .from("customer_shop_items")
        .select("product_id, item_type, quantity")
        .eq("user_id", userId);

      if (!active) return;

      if (error) {
        console.error("Customer items loading error:", error.message);
        setMessage("حدث خطأ أثناء تحميل بيانات حسابك");
        setItemsLoading(false);
        return;
      }

      setSavedItems((data ?? []) as SavedItem[]);
      setSavedOwnerId(userId);
      setItemsLoading(false);
    }

    void fetchCustomerItems();

    return () => {
      active = false;
    };
  }, [userId]);

  // Convert saved product IDs into full product objects
  useEffect(() => {
    if (!userId || savedOwnerId !== userId) {
      setCartItems([]);
      setWishlistItems([]);
      setCompareItems([]);
      return;
    }

    const productMap = new Map(
      products.map((product) => [product.id, product]),
    );

    const customerCart: CartItem[] = [];
    const customerWishlist: ShopProduct[] = [];
    const customerCompare: ShopProduct[] = [];

    savedItems.forEach((savedItem) => {
      const product = productMap.get(savedItem.product_id);

      if (!product) return;

      if (savedItem.item_type === "cart") {
        customerCart.push({
          ...product,
          quantity: Math.max(1, savedItem.quantity || 1),
        });
      }

      if (savedItem.item_type === "wishlist") {
        customerWishlist.push(product);
      }

      if (savedItem.item_type === "compare") {
        customerCompare.push(product);
      }
    });

    setCartItems(customerCart);
    setWishlistItems(customerWishlist);
    setCompareItems(customerCompare);
  }, [savedItems, products, userId, savedOwnerId]);

  // Save or update an item in Supabase
  const saveCustomerItem = async (
    productId: number,
    itemType: "cart" | "wishlist" | "compare",
    quantity = 1,
  ) => {
    if (!userId) return false;

    const currentUserId = userId;

    const { error } = await supabase
      .from("customer_shop_items")
      .upsert(
        {
          user_id: currentUserId,
          product_id: productId,
          item_type: itemType,
          quantity,
        },
        {
          onConflict: "user_id,product_id,item_type",
        },
      );

    if (error) {
      console.error("Save customer item error:", error.message);
      setMessage("حصل خطأ أثناء حفظ البيانات");
      return false;
    }

    return true;
  };

  // Delete an item from Supabase
  const deleteCustomerItem = async (
    productId: number,
    itemType: "cart" | "wishlist" | "compare",
  ) => {
    if (!userId) return false;

    const currentUserId = userId;

    const { error } = await supabase
      .from("customer_shop_items")
      .delete()
      .eq("user_id", currentUserId)
      .eq("product_id", productId)
      .eq("item_type", itemType);

    if (error) {
      console.error("Delete customer item error:", error.message);
      setMessage("حصل خطأ أثناء حذف المنتج");
      return false;
    }

    return true;
  };

  // Add to cart
  const addToCart = (product: ShopProduct) => {
    if (!userId || itemsLoading || savedOwnerId !== userId) {
      setMessage("سجل الدخول أولاً");
      return;
    }

    const existing = cartItems.find((item) => item.id === product.id);
    const newQuantity = existing ? existing.quantity + 1 : 1;

    setCartItems((prev) => {
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    void saveCustomerItem(product.id, "cart", newQuantity).then((success) => {
      if (success) {
        setMessage("تمت إضافة المنتج إلى السلة بنجاح");
      }
    });
  };

  // Toggle wishlist
  const toggleWishlist = (product: ShopProduct) => {
    if (!userId || itemsLoading || savedOwnerId !== userId) {
      setMessage("سجل الدخول أولاً");
      return;
    }

    const exists = wishlistItems.some((item) => item.id === product.id);

    if (exists) {
      setWishlistItems((prev) =>
        prev.filter((item) => item.id !== product.id),
      );

      void deleteCustomerItem(product.id, "wishlist").then((success) => {
        if (success) {
          setMessage("تم حذف المنتج من المفضلة");
        }
      });
    } else {
      setWishlistItems((prev) => [...prev, product]);

      void saveCustomerItem(product.id, "wishlist").then((success) => {
        if (success) {
          setMessage("تمت إضافة المنتج إلى المفضلة");
        }
      });
    }
  };

  // Toggle compare
  const toggleCompare = (product: ShopProduct) => {
    if (!userId || itemsLoading || savedOwnerId !== userId) {
      setMessage("سجل الدخول أولاً");
      return;
    }

    const exists = compareItems.some((item) => item.id === product.id);

    if (exists) {
      setCompareItems((prev) =>
        prev.filter((item) => item.id !== product.id),
      );

      void deleteCustomerItem(product.id, "compare").then((success) => {
        if (success) {
          setMessage("تم حذف المنتج من المقارنة");
        }
      });
    } else {
      setCompareItems((prev) => [...prev, product]);

      void saveCustomerItem(product.id, "compare").then((success) => {
        if (success) {
          setMessage("تمت إضافة المنتج إلى المقارنة");
        }
      });
    }
  };

  // Remove from cart
  const removeFromCart = (id: number) => {
    if (!userId) return;

    setCartItems((prev) => prev.filter((item) => item.id !== id));

    void deleteCustomerItem(id, "cart");
  };

  // Update cart quantity
  const updateQuantity = (id: number, quantity: number) => {
    if (!userId || quantity < 1) return;

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );

    void saveCustomerItem(id, "cart", quantity);
  };

  // Clear cart from Supabase for the current customer
  const clearCart = async (): Promise<boolean> => {
    if (!userId || savedOwnerId !== userId) {
      setMessage("سجل الدخول أولاً");
      return false;
    }

    const currentUserId = userId;

    const { error } = await supabase
      .from("customer_shop_items")
      .delete()
      .eq("user_id", currentUserId)
      .eq("item_type", "cart");

    if (error) {
      console.error("Clear cart error:", error.message);
      setMessage("حصل خطأ أثناء تفريغ السلة");
      return false;
    }

    setCartItems([]);
    setSavedItems((prev) =>
      prev.filter((item) => item.item_type !== "cart"),
    );

    return true;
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
        clearCart,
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
