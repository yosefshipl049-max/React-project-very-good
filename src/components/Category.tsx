import { Link } from "react-router-dom";

const TlinksFooter = [
  { Path: "/categoris/dried-fruit", name: "Dried Fruit" },
  { Path: "/categoris/cookies", name: "Cookies" },
  { Path: "/categoris/foods", name: "Foods" },
  { Path: "/categoris/fresh-fruit", name: "Fresh Fruit" },
  { Path: "/categoris/tuber-root", name: "Tuber Root" },
  { Path: "/categoris/vegetables", name: "Vegetables" },
];

export default function Category() {
  return (
    <div className="flex min-w-0 flex-col gap-2 text-sm sm:gap-3 sm:text-base">
      <p className="py-2 font-semibold text-green">Category</p>

      <hr className="w-full border-gray-200" />

      {TlinksFooter.map((e) => (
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