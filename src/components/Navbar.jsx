import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="ml-6 flex flex-1 items-center justify-end text-[#3f5f66] sm:ml-8">
      <div className="flex items-center gap-6 sm:gap-8 md:gap-12">
        <a
          href="#features"
          className="py-2 text-sm font-medium hover:text-[#6A9DA6]"
        >
          Features
        </a>
        <a
          href="#pricing"
          className="py-2 text-sm font-medium hover:text-[#6A9DA6]"
        >
          Pricings
        </a>
        <a
          href="#contact"
          className="py-2 text-sm font-medium hover:text-[#6A9DA6]"
        >
          Contact
        </a>
      </div>

      <div className="ml-8 py-2 text-sm font-medium sm:ml-12 ">
        <Link
          to="/login"
          className="bg-[#618d95] p-3 px-4 rounded-md text-white  hover:bg-[#3f5f66]"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}
