import { Outlet } from "react-router-dom";
import Footer from "./common/Footer";
import Navbar from "./common/Navbar";
import { ShopProvider } from "./context/ShopContext";
import Toast from "./common/Toast";
import NewsletterPopup from "./common/NewsletterPopup";


export default function Layout() {
  return (
    <ShopProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <Toast />

        <Outlet />

        <Footer />

        <NewsletterPopup/>
      </div>
    </ShopProvider>
  );
}