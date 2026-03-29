export default function Footer() {
  return (
    <footer className="bg-[#08142f] text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-1">
          <h2 className="text-[44px] font-bold">DigiTools</h2>
          <p className="mt-5 text-[17px] leading-8 text-white/75 max-w-[280px]">
            Premium digital tools for creators, professionals, and businesses.
            Work smarter with our suite of powerful tools.
          </p>
        </div>

        <div>
          <h4 className="text-[24px] font-semibold mb-5">Product</h4>
          <ul className="space-y-4 text-white/75 text-[17px]">
            <li>Features</li>
            <li>Pricing</li>
            <li>Templates</li>
            <li>Integrations</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[24px] font-semibold mb-5">Company</h4>
          <ul className="space-y-4 text-white/75 text-[17px]">
            <li>About</li>
            <li>Blog</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[24px] font-semibold mb-5">Resources</h4>
          <ul className="space-y-4 text-white/75 text-[17px]">
            <li>Documentation</li>
            <li>Help Center</li>
            <li>Community</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[24px] font-semibold mb-5">Social Links</h4>
          <div className="flex gap-3">
            <div className="w-11 h-11 rounded-full bg-white text-[#08142f] flex items-center justify-center font-bold">
              ◉
            </div>
            <div className="w-11 h-11 rounded-full bg-white text-[#08142f] flex items-center justify-center font-bold">
              f
            </div>
            <div className="w-11 h-11 rounded-full bg-white text-[#08142f] flex items-center justify-center font-bold">
              𝕏
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-white/60 text-[15px]">
        <p>© 2026 DigiTools. All rights reserved.</p>

        <div className="flex flex-wrap gap-6">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookies</span>
        </div>
      </div>
    </footer>
  );
}