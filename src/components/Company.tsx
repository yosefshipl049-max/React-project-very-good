
import { Link } from "react-router-dom";

const Tlinks_2 = [
  { Path: "pages", name: "About us" },
  { Path: "pages", name: "Delivery" },
  { Path: "pages", name: "Legal Notice" },
  { Path: "pages", name: "Terms & conditions" },
  { Path: "pages", name: "Secure payment" },
  { Path: "pages", name: "Contact us" },
];

export default function Company() {
  return (
    <div className="flex min-w-0 flex-col gap-2 text-sm sm:gap-3 sm:text-base">
      <p className="py-2 font-semibold text-green">Compony</p>

      <hr className="w-full border-gray-200" />

      {Tlinks_2.map((e, ind) => (
        <Link
          key={ind}
          to={e.Path}
          className="w-fit max-w-full break-words py-1 transition-colors duration-300 hover:text-green"
        >
          {e.name}
        </Link>
      ))}
    </div>
  );
}
