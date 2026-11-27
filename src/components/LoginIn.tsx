
import { Link } from "react-router-dom";
import { FaRegUser } from "react-icons/fa";

const pages = [
  { id: 1, Path: "", name: "Register" },
  { id: 2, Path: "", name: "Checkout" },
  { id: 3, Path: "login", name: "Login" },
];

export default function LoginIn() {
  return (
    <div className="relative group">
      <div className="flex items-center gap-3 cursor-pointer">
        <FaRegUser className="text-2xl group-hover:text-green transition-colors" />

        <span className="text-second flex flex-col text-[14px] group-hover:text-green">
          Account
          <span className="text-black font-bold leading-3">
            Login
          </span>
        </span>
      </div>

      <div className="hidden group-hover:flex flex-col gap-3 absolute top-full right-0 bg-white shadow-lg rounded-md p-4 min-w-40 z-50">
        {pages.map((e) => (
          <Link
            key={e.id}
            to={e.Path}
            className="text-second hover:text-green duration-300"
          >
            {e.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
