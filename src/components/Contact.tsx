import { Link } from "react-router-dom";
import { CiLocationOn } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const Tlinks_4 = [
  {
    Path: "login",
    name: "2548 Broaddus Maple Court,Madisonville KY 4783, USA.",
    icon: <CiLocationOn className="text-6xl text-green" />,
  },
  {
    Path: "login",
    name: "+00 9876543210",
    icon: <FaWhatsapp className="text-xl text-green" />,
  },
  {
    Path: "login",
    name: "example@email.com",
    icon: <MdOutlineEmail className="text-xl text-green" />,
  }
];

export default function Contact() {
  return (
    <div className="flex flex-col gap-3">
      <p className="py-2">Contact</p>
      <hr />

      {Tlinks_4.map((e, index) => (
        <Link
          key={index}
          to={e.Path}
          className="duration-300 hover:text-green underline flex items-center gap-2 text-base"
        >
          {e.icon}
          {e.name}
        </Link>
      ))}
    </div>
  );
}
