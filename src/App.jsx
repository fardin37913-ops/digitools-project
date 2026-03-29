import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import productsData from "./data/products.json";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";
import SectionToggle from "./components/SectionToggle";
import ProductsSection from "./components/ProductsSection";
import CartSection from "./components/CartSection";
import StepsSection from "./components/StepsSection";
import PricingSection from "./components/PricingSection";
import Footer from "./components/Footer";

export default function App() {
  const [activeTab, setActiveTab] = useState("products");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      toast.info(`${product.name} is already in your cart`);
      return;
    }

    setCart([...cart, product]);
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (id) => {
    const product = cart.find((item) => item.id === id);
    setCart(cart.filter((item) => item.id !== id));
    toast.error(`${product?.name || "Product"} removed from cart`);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.info("Your cart is empty");
      return;
    }

    setCart([]);
    toast.success("Proceed to checkout completed. Cart cleared.");
  };

  return (
    <div className="bg-[#f5f5f7] text-[#111827]">
      <Navbar cartCount={cart.length} />
      <Banner />
      <Stats />

      <main className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionToggle
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          cartCount={cart.length}
        />

        {activeTab === "products" ? (
          <ProductsSection products={productsData} addToCart={addToCart} />
        ) : (
          <CartSection
            cart={cart}
            removeFromCart={removeFromCart}
            handleCheckout={handleCheckout}
          />
        )}
      </main>

      <StepsSection />
      <PricingSection />
      <Footer />

      <ToastContainer position="top-right" autoClose={2200} />
    </div>
  );
}