import { useEffect } from "react";
import { useShop } from "../context/ShopContext";

export default function Toast() {
  const { message, clearMessage } = useShop();

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      clearMessage();
    }, 2500);

    return () => clearTimeout(timer);
  }, [message, clearMessage]);

  if (!message) return null;

  return (
    <div className="fixed top-5 right-5 z-50 bg-green text-white px-6 py-4 rounded-lg shadow-lg">
      {message}
    </div>
  );
}