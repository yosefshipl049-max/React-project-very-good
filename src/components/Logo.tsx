import image_1 from "../assets/images/apple-touch-icon-72x72-precomposed-ea6fb08063069270d41814bdc.png";
import { Link } from "react-router-dom";


export default function Logo() {
  return (
    <Link to='' className="flex gap-0.5 sm:gap-[3px] items-center">
      <img
        className="w-3.5 h-3.5 sm:w-5 sm:h-5 object-cover"
        src={image_1}
        alt="Envato Logo"
      />
      <h1 className="text-base sm:text-xl font-black tracking-wider text-white">
        envato<span className="font-extralight">market</span>
      </h1>
    </Link>
  );
}