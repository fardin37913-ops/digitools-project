export default function ProductCard({ product, addToCart }) {
  const badgeStyles = {
    warning: "bg-[#fef3c7] text-[#d97706]",
    secondary: "bg-[#ede9fe] text-[#7c3aed]",
    success: "bg-[#dcfce7] text-[#16a34a]"
  };

  return (
    <div className="bg-white rounded-2xl border border-[#e5e7eb] p-6 shadow-sm hover:shadow-md transition duration-300">
      <div className="flex items-start justify-between gap-4">
        <div className="w-14 h-14 rounded-full border border-[#e5e7eb] flex items-center justify-center text-2xl bg-[#fafafa]">
          {product.icon}
        </div>

        <span
          className={`text-xs px-3 py-1 rounded-full font-medium ${
            badgeStyles[product.tagType] || "bg-gray-100 text-gray-700"
          }`}
        >
          {product.tag}
        </span>
      </div>

      <h3 className="mt-6 text-[32px] leading-tight font-bold text-[#111827]">
        {product.name}
      </h3>

      <p className="mt-4 text-[17px] leading-7 text-[#6b7280] min-h-[84px]">
        {product.description}
      </p>

      <div className="mt-5">
        <span className="text-[44px] font-bold text-[#111827]">
          ${product.price}
        </span>
        <span className="ml-1 text-[18px] text-[#6b7280]">
          /{product.period === "one-time" ? "One-Time" : "Mo"}
        </span>
      </div>

      <ul className="mt-5 space-y-3 text-[16px] text-[#6b7280]">
        {product.features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <span className="text-[#22c55e] font-bold">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => addToCart(product)}
        className="btn w-full mt-7 h-[54px] min-h-[54px] rounded-full bg-gradient-to-r from-[#4f46e5] to-[#a21caf] hover:from-[#4338ca] hover:to-[#86198f] text-white border-none shadow-none text-[16px]"
      >
        Buy Now
      </button>
    </div>
  );
}