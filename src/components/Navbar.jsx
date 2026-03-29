export default function Navbar({ cartCount }) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="navbar min-h-[74px] px-0">
          <div className="navbar-start">
            <a className="text-[26px] md:text-[28px] font-bold text-[#7c3aed]">
              DigiTools
            </a>
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 text-[15px] text-[#374151] gap-2">
              <li><a>Products</a></li>
              <li><a>Features</a></li>
              <li><a>Pricing</a></li>
              <li><a>Testimonials</a></li>
              <li><a>FAQ</a></li>
            </ul>
          </div>

          <div className="navbar-end gap-3">
            <button className="btn btn-ghost btn-circle text-lg">🛒</button>
            <a className="hidden md:inline text-[15px] text-[#374151]">Login</a>
            <button className="btn h-[42px] min-h-[42px] px-6 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white border-none shadow-none">
              Get Started
            </button>
            <div className="badge badge-primary border-none bg-[#4f46e5] text-white h-8 min-w-8 rounded-xl">
              {cartCount}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}