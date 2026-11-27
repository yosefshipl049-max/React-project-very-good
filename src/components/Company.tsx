import { Link } from "react-router-dom";

const Tlinks_2 = [
  { Path: "pages", name: "About us" },
  { Path: "pages", name: "Delivery" },
  { Path: "pages", name: "Legal Notice" },
  { Path: "pages", name: "Terms & conditions" },
  { Path: "pages", name: "Secure payment" },
  { Path: "pages", name: "Contact us" }
]

export default function Company() {
  return (
          <div className="flex flex-col gap-3">
        <p className="py-2">Company</p>
        <hr />

        {Tlinks_2.map((e, ind) => (
          <Link
            key={ind}
            to={e.Path}
            className="duration-300 hover:text-green underline"
          >
            {e.name}
          </Link>
        ))}
      </div>
  )
}
