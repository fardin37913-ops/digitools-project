export default function Stats() {
  const stats = [
    { value: "50K+", label: "Active Users" },
    { value: "200+", label: "Premium Tools" },
    { value: "4.9", label: "Rating" }
  ];

  return (
    <section className="bg-gradient-to-r from-[#4f46e5] to-[#c026d3] py-10 md:py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 text-center text-white">
          {stats.map((item, index) => (
            <div
              key={index}
              className="py-3 md:py-1 border-white/30 md:border-r last:border-r-0"
            >
              <h3 className="text-5xl md:text-6xl font-bold">{item.value}</h3>
              <p className="mt-3 text-xl text-white/90">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}