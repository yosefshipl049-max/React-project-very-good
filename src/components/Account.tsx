import { Link } from "react-router-dom"


const Tlinks_3 = [
  { Path: "login", name: 'Sign In' },
  { Path: "login", name: 'View Cart' },
  { Path: "login", name: 'Return Policy' },
  { Path: "login", name: 'Become a Vendor' },
  { Path: "login", name: 'Affiliate Program' },
  { Path: "login", name: 'Payments' }
]

export default function Account() {
  return (
        <div className="flex flex-col gap-3">
      <p className="py-2">Account</p>
      <hr />

      {Tlinks_3.map((e, index) => (
        <Link
          key={index}
          to={e.Path}
          className="duration-300 hover:text-green underline"
        >
          {e.name}
        </Link>
      ))}
    </div>
  )
}
