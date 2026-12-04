import { CiLocationOn } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const Tlinks_4 = [
  {
    Path: "https://www.google.com/maps/search/?api=1&query=2548+Broaddus+Maple+Court+Madisonville+KY+4783+USA",
    name: "2548 Broaddus Maple Court, Madisonville KY 4783, USA.",
    icon: <CiLocationOn className="shrink-0 text-3xl text-green sm:text-4xl" />,
    external: true,
  },
  {
    Path: "tel:+009876543210",
    name: "+00 9876543210",
    icon: <FaWhatsapp className="shrink-0 text-xl text-green" />,
    external: true,
  },
  {
    Path: "mailto:example@email.com",
    name: "example@email.com",
    icon: <MdOutlineEmail className="shrink-0 text-xl text-green" />,
    external: true,
  },
];

export default function Contact() {
  return (
    <div className="flex min-w-0 flex-col gap-2 text-sm sm:gap-3 sm:text-base">
      <p className="py-2 font-semibold text-green">Contact</p>

      <hr className="w-full border-gray-200" />

      {Tlinks_4.map((e) => (
        <a
          key={e.Path}
          href={e.Path}
          target={e.Path.startsWith("https") ? "_blank" : undefined}
          rel={e.Path.startsWith("https") ? "noreferrer" : undefined}
          className="
            flex min-w-0 items-center gap-2
            break-words py-1
            transition-colors duration-300
            hover:text-green
          "
        >
          {e.icon}

          <span className="min-w-0 break-words">{e.name}</span>
        </a>
      ))}
    </div>
  );
}