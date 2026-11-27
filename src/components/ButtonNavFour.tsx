
import { HiOutlineViewGrid } from "react-icons/hi";
import { FaAngleDown } from "react-icons/fa6";

export default function ButtonNavFour() {
  return (
    <button className="flex cursor-pointer items-center gap-3 px-5 py-3 bg-[#4bb58f] text-white rounded-md">
      <HiOutlineViewGrid className="text-xl" />

      <span>All Categories</span>

      <FaAngleDown />
    </button>
  );
}
