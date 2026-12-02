
import { Link } from "react-router-dom";

const Tlinks_3 = [
  { Path: "login", name: "Sign In" },
  { Path: "login", name: "View Cart" },
  { Path: "login", name: "Return Policy" },
  { Path: "login", name: "Become a Vendor" },
  { Path: "login", name: "Affiliate Program" },
  { Path: "login", name: "Payments" },
];

export default function Account() {
  return (
    <div className="flex min-w-0 flex-col gap-2 text-sm sm:gap-3 sm:text-base">

      <p className="py-2 font-semibold text-green">Account</p>
      <hr className="w-full border-gray-200" />

      {Tlinks_3.map((e, index) => (
        <Link
          key={index}
          to={e.Path}
          className="w-fit max-w-full break-words py-1 transition-colors duration-300 hover:text-green"
        >
          {e.name}
        </Link>
      ))}
    </div>
  );
}
