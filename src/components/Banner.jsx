export default function Banner() {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-16 pb-12 md:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#ede9fe] px-4 py-2 text-sm text-[#7c3aed] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#7c3aed]"></span>
            New: AI-Powered Tools Available
          </div>

          <h1 className="text-[42px] leading-[1.08] md:text-[66px] md:leading-[1.04] font-bold text-[#111827] max-w-[620px]">
            Supercharge Your Digital Workflow
          </h1>

          <p className="mt-6 max-w-[560px] text-[18px] leading-8 text-[#6b7280]">
            Access premium AI tools, design assets, templates, and productivity
            software all in one place. Start creating faster today.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="btn h-[50px] min-h-[50px] px-7 rounded-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white border-none shadow-none">
              Explore Products
            </button>

            <button className="btn h-[50px] min-h-[50px] px-7 rounded-full bg-white border border-[#8b5cf6] text-[#6d28d9] hover:bg-[#f5f3ff] shadow-none">
              ▶ Watch Demo
            </button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[420px] h-[420px] rounded-2xl bg-gradient-to-br from-[#f3f4f6] via-[#f9fafb] to-[#e5e7eb] border border-[#e5e7eb] shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(124,58,237,0.12),transparent_35%),radial-gradient(circle_at_30%_70%,rgba(79,70,229,0.12),transparent_35%)]"></div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-[270px] h-[270px]">
                <div className="absolute top-0 left-10 w-20 h-20 rounded-full border-4 border-white/90"></div>
                <div className="absolute top-8 right-4 w-16 h-16 rounded-full border-4 border-white/90"></div>
                <div className="absolute bottom-10 left-0 w-24 h-24 rounded-full border-4 border-white/90"></div>
                <div className="absolute bottom-0 right-8 w-20 h-20 rounded-full border-4 border-white/90"></div>

                <div className="absolute top-[35%] left-[12%] right-[12%] h-[2px] bg-white/90"></div>
                <div className="absolute top-[52%] left-[18%] right-[6%] h-[2px] bg-white/90"></div>
                <div className="absolute top-[66%] left-[10%] right-[18%] h-[2px] bg-white/90"></div>

                <div className="absolute left-[28%] top-[10%] bottom-[20%] w-[2px] bg-white/90"></div>
                <div className="absolute left-[56%] top-[22%] bottom-[8%] w-[2px] bg-white/90"></div>

                <div className="absolute inset-0 flex items-center justify-center text-[120px] opacity-20">
                  ✋
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}