export default function CartSection({ cart, removeFromCart, handleCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <section className="pb-16 md:pb-20">
        <div className="bg-white rounded-2xl border border-[#e5e7eb] p-10 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-[#111827]">
            Your Cart is Empty
          </h3>
          <p className="mt-3 text-[17px] text-[#6b7280]">
            Add some products to see them here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="pb-16 md:pb-20">
      <div className="bg-white rounded-2xl border border-[#e5e7eb] p-5 md:p-8">
        <h3 className="text-[30px] md:text-[36px] font-bold text-[#111827] mb-6">
          Your Cart
        </h3>

        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#f8fafc] rounded-xl p-4 md:p-5"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-white border border-[#e5e7eb] flex items-center justify-center text-2xl">
                  {item.icon}
                </div>

                <div>
                  <h4 className="text-[20px] font-semibold text-[#111827]">
                    {item.name}
                  </h4>
                  <p className="text-[#6b7280] text-[15px] mt-1">
                    ${item.price}
                  </p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-[#ec4899] font-medium text-[15px] self-start md:self-center"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-center text-[18px] md:text-[20px] font-semibold text-[#111827]">
          <span>Total:</span>
          <span>${total}</span>
        </div>

        <button
          onClick={handleCheckout}
          className="btn w-full mt-6 h-[54px] min-h-[54px] rounded-full bg-gradient-to-r from-[#4f46e5] to-[#a21caf] hover:from-[#4338ca] hover:to-[#86198f] text-white border-none shadow-none"
        >
          Proceed To Checkout
        </button>
      </div>
    </section>
  );
}