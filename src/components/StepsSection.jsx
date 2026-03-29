export default function StepsSection() {
  const steps = [
    {
      number: "01",
      icon: "👤",
      title: "Create Account",
      description:
        "Sign up for free in seconds. No credit card required to get started."
    },
    {
      number: "02",
      icon: "📦",
      title: "Choose Products",
      description:
        "Browse our catalog and select the tools that fit your needs."
    },
    {
      number: "03",
      icon: "🚀",
      title: "Start Creating",
      description:
        "Download and start using your premium tools immediately."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
      <div className="text-center">
        <h2 className="text-[38px] md:text-[54px] font-bold text-[#111827]">
          Get Started In 3 Steps
        </h2>
        <p className="mt-4 text-[17px] text-[#6b7280]">
          Start using premium digital tools in minutes, not hours.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="relative bg-white rounded-2xl border border-[#e5e7eb] p-8 text-center min-h-[290px]"
          >
            <div className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#7c3aed] text-white flex items-center justify-center text-sm font-semibold">
              {step.number}
            </div>

            <div className="w-24 h-24 mx-auto rounded-full bg-[#f3e8ff] flex items-center justify-center text-5xl mt-4">
              {step.icon}
            </div>

            <h3 className="mt-8 text-[32px] leading-tight font-bold text-[#111827]">
              {step.title}
            </h3>

            <p className="mt-4 text-[17px] leading-7 text-[#6b7280]">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}