import { Link } from "react-router-dom";

const Tlinks_2 = [
  { Path: "/pages/about-us", name: "About us" },
  { Path: "/pages/delivery", name: "Delivery" },
  { Path: "/pages/legal-notice", name: "Legal Notice" },
  { Path: "/pages/terms-and-conditions", name: "Terms & conditions" },
  { Path: "/pages/secure-payment", name: "Secure payment" },
  { Path: "/pages/contact-us", name: "Contact us" },
];

export default function Company() {
  return (
    <div className="flex min-w-0 flex-col gap-2 text-sm sm:gap-3 sm:text-base">
      <p className="py-2 font-semibold text-green">Company</p>

      <hr className="w-full border-gray-200" />

      {Tlinks_2.map((e) => (
        <Link
          key={e.Path}
          to={e.Path}
          className="w-fit max-w-full break-words py-1 transition-colors duration-300 hover:text-green"
        >
          {e.name}
        </Link>
      ))}
    </div>
  );
}