
import ButtonNavFour from "../components/ButtonNavFour";
import ButtonTwoNavFour from "../components/ButtonTwoNavFour";
import CategoriesMenu from "../components/CategoriesMenu";
import LinksNavFour from "../components/LinksNavFour";

export default function NavbarFour() {
  return (
    <nav className="px-25 py-4 flex items-center justify-between border-y border-gray-200">

      <div className="relative group w-fit">

        <ButtonNavFour />

        <div
          className="
            absolute top-full left-0 pt-3 w-[750px] z-50
            invisible opacity-0 -translate-y-4
            group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
            transition-all duration-500 ease-in-out
          "
        >
          <CategoriesMenu />
        </div>

      </div>

      <LinksNavFour />

      <ButtonTwoNavFour />

    </nav>
  );
}
