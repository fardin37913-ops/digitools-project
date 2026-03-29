export default function PricingSection() {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for getting started",
      price: 0,
      buttonText: "Get Started Free",
      featured: false,
      features: [
        "Access to 10 free tools",
        "Basic templates",
        "Community support",
        "1 project per month"
      ]
    },
    {
      name: "Pro",
      description: "Best for professionals",
      price: 29,
      buttonText: "Start Pro Trial",
      featured: true,
      features: [
        "Access to all premium tools",
        "Unlimited templates",
        "Priority support",
        "Unlimited projects",
        "Cloud sync",
        "Advanced analytics"
      ]
    },
    {
      name: "Enterprise",
      description: "For teams and businesses",
      price: 99,
      buttonText: "Contact Sales",
      featured: false,
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "Custom branding"
      ]
    }
  ];

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="text-center">
          <h2 className="text-[40px] md:text-[56px] font-bold text-[#111827]">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-[17px] text-[#6b7280]">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-7 md:p-8 relative ${
                plan.featured
                  ? "bg-gradient-to-br from-[#4f46e5] to-[#c026d3] text-white border-none shadow-lg"
                  : "bg-white border-[#e5e7eb]"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#fcd34d] text-[#b45309] text-xs font-medium px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-[32px] font-bold">{plan.name}</h3>
              <p className={`mt-2 text-[16px] ${plan.featured ? "text-white/85" : "text-[#6b7280]"}`}>
                {plan.description}
              </p>

              <div className="mt-7">
                <span className="text-[52px] font-bold">${plan.price}</span>
                <span className={`text-[20px] ml-1 ${plan.featured ? "text-white/85" : "text-[#6b7280]"}`}>
                  /Month
                </span>
              </div>

              <ul className="mt-7 space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex gap-3 items-center text-[16px]">
                    <span>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`btn w-full mt-8 h-[54px] min-h-[54px] rounded-full border-none shadow-none ${
                  plan.featured
                    ? "bg-white text-[#6d28d9] hover:bg-[#f5f3ff]"
                    : "bg-gradient-to-r from-[#4f46e5] to-[#a21caf] hover:from-[#4338ca] hover:to-[#86198f] text-white"
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#4f46e5] to-[#c026d3] py-20 md:py-24 mt-4">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-[40px] md:text-[58px] leading-tight font-bold">
            Ready To Transform Your Workflow?
          </h2>

          <p className="mt-5 text-[18px] leading-8 text-white/90">
            Join thousands of professionals who are already using DigiTools to
            work smarter. Start your free trial today.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="btn h-[52px] min-h-[52px] px-8 rounded-full bg-white text-[#6d28d9] border-none shadow-none hover:bg-[#f5f3ff]">
              Explore Products
            </button>

            <button className="btn h-[52px] min-h-[52px] px-8 rounded-full bg-transparent border border-white text-white shadow-none hover:bg-white/10">
              View Pricing
            </button>
          </div>

          <p className="mt-6 text-[16px] text-white/85">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </section>
    </>
  );
}