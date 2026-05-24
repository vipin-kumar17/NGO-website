import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setMobile(window.innerWidth < 768);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-orange-400">
          CharanVandan
        </h1>

        {/* Desktop Navbar */}
        {!mobile && (
          <div className="flex items-center gap-10 text-sm font-medium">

            <a href="#about" className="hover:text-orange-400 transition">
              About
            </a>

            <a href="#campaigns" className="hover:text-orange-400 transition">
              Campaigns
            </a>

            <a href="#impact" className="hover:text-orange-400 transition">
              Impact
            </a>

            <a href="#contact" className="hover:text-orange-400 transition">
              Contact
            </a>

            <button className="px-6 py-3 bg-orange-500 rounded-full hover:bg-orange-600 transition">
              Donate
            </button>

          </div>
        )}

        {/* Mobile Hamburger */}
        {mobile && (
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={32} /> : <Menu size={32} />}
          </button>
        )}

      </div>

      {/* Mobile Menu */}
      {mobile && open && (
        <div className="bg-[#111827] border-t border-white/10 p-6 flex flex-col gap-6 text-lg">

          <a href="#about">About</a>

          <a href="#campaigns">Campaigns</a>

          <a href="#impact">Impact</a>

          <a href="#contact">Contact</a>

        </div>
      )}
    </nav>
  );
}

export default Navbar;