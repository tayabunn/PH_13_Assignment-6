import { ShoppingCart } from "lucide-react";

const Navbar = ({ cartCount }) => {
  const navLinks = [
    { href: "#products", label: "products" },
    { href: "#steps", label: "steps" },
    { href: "#pricing", label: "pricing" },
    { href: "#workflow", label: "workflow" },
    { href: "#footer", label: "contact" },
  ];

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="section-container flex w-full">
          <div className="navbar-start">
            <div className="dropdown">
              <div tabIndex={0} role="button" aria-label="open navigation menu" className="btn btn-ghost lg:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 flex items-center ml-2">
              <img src="/DigiTools.png" className="w-24" alt="DigiTools Logo" />
            </div>
          </div>

          <div className="navbar-center hidden lg:flex">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="btn-sm font-semibold cursor-pointer hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="navbar-end gap-2">
            <div className="indicator">
              {cartCount > 0 && <span className="indicator-item badge badge-primary font-bold text-xs">{cartCount}</span>}
              <a href="#products" aria-label="view product section" className="btn btn-ghost btn-circle">
                <ShoppingCart className="w-5 h-5" />
              </a>
            </div>
            <a href="#pricing" className="btn btn-ghost font-bold hidden md:inline-flex">log in</a>
            <a href="#workflow" className="btn btn-primary rounded-full px-6 font-bold hidden sm:inline-flex">
              get started
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
