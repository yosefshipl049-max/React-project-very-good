import { Link } from "react-router-dom";

const TlinksFooter = [
  { Path: "categoris", name: "Dried Fruit" },
  { Path: "categoris", name: "Cookies" },
  { Path: "categoris", name: "Foods" },
  { Path: "categoris", name: "Fresh Fruit" },
  { Path: "categoris", name: "Tuber Root" },
  { Path: "categoris", name: "Vegetables" },
];

export default function Category() {
  return (
    <div className="flex flex-col gap-3">
      <p className="py-2">Category</p>
      <hr />

      {TlinksFooter.map((e, index) => (
        <Link
          key={index}
          to={e.Path}
          className="duration-300 hover:text-green underline"
        >
          {e.name}
        </Link>
      ))}
    </div>
  );
}