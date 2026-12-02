
import { Link } from "react-router-dom";
import { CiLocationOn } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const Tlinks_4 = [
  {
    Path: "login",
    name: "2548 Broaddus Maple Court, Madisonville KY 4783, USA.",
    icon: <CiLocationOn className="shrink-0 text-3xl text-green sm:text-4xl" />,
  },
  {
    Path: "login",
    name: "+00 9876543210",
    icon: <FaWhatsapp className="shrink-0 text-xl text-green" />,
  },
  {
    Path: "login",
    name: "example@email.com",
    icon: <MdOutlineEmail className="shrink-0 text-xl text-green" />,
  },
];

export default function Contact() {
  return (
    <div className="flex min-w-0 flex-col gap-2 text-sm sm:gap-3 sm:text-base">
      <p className="py-2 font-semibold text-green">Contact</p>

      <hr className="w-full border-gray-200" />

      {Tlinks_4.map((e, index) => (
        <Link
          key={index}
          to={e.Path}
          className="
            flex min-w-0 items-center gap-2
            break-words py-1
            transition-colors duration-300
            hover:text-green
          "
        >
          {e.icon}

          <span className="min-w-0 break-words">
            {e.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
