export default function SectionToggle({ activeTab, setActiveTab, cartCount }) {
  return (
    <section className="py-16 md:py-20 text-center">
      <h2 className="text-[40px] md:text-[56px] font-bold text-[#111827] leading-tight">
        Premium Digital Tools
      </h2>

      <p className="mt-4 max-w-3xl mx-auto text-[17px] leading-7 text-[#6b7280]">
        Choose from our curated collection of premium digital products designed
        to boost your productivity and creativity.
      </p>

      <div className="mt-7 inline-flex bg-white border border-gray-200 rounded-full p-1 shadow-sm">
        <button
          onClick={() => setActiveTab("products")}
          className={`h-[46px] px-8 rounded-full text-[15px] font-medium transition ${
            activeTab === "products"
              ? "bg-[#6d28d9] text-white shadow"
              : "text-[#374151]"
          }`}
        >
          Products
        </button>

        <button
          onClick={() => setActiveTab("cart")}
          className={`h-[46px] px-8 rounded-full text-[15px] font-medium transition ${
            activeTab === "cart"
              ? "bg-[#6d28d9] text-white shadow"
              : "text-[#374151]"
          }`}
        >
          Cart ({cartCount})
        </button>
      </div>
    </section>
  );
}