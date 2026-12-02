
import ButtonNavFour from "../components/ButtonNavFour";
import ButtonTwoNavFour from "../components/ButtonTwoNavFour";
import CategoriesMenu from "../components/CategoriesMenu";
import LinksNavFour from "../components/LinksNavFour";

export default function NavbarFour() {
  return (
    <nav
      className="
        hidden w-full flex-wrap items-center justify-between
        gap-4 border-y border-gray-200 py-4

        px-2
        min-[375px]:px-3
        min-[501px]:px-4
        min-[768px]:px-6
        min-[993px]:flex min-[993px]:px-8
        min-[1200px]:px-10
        min-[1400px]:px-25
      "
    >
      {/* All Categories */}
      <div className="relative group shrink-0">
        <ButtonNavFour />

        <div
          className="
            invisible absolute left-0 top-full z-50
            w-[min(750px,calc(100vw-32px))] pt-3
            -translate-y-4 opacity-0

            transition-all duration-500 ease-in-out

            group-hover:visible
            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          <CategoriesMenu />
        </div>
      </div>

      {/* Navigation Links */}
      <LinksNavFour />

      {/* Right Button */}
      <ButtonTwoNavFour />
    </nav>
  );
}
