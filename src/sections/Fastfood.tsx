
import Tasty from "../components/Tasty";
import Fresh from "../components/Fresh";

const responsivePadding =
  "px-[clamp(12px,calc(8.585vw_-_20.2px),100px)]";

export default function Fastfood() {
  return (
    <section
      className={`w-full py-7 sm:py-9 lg:py-12 ${responsivePadding}`}
    >
      <div className="mx-auto grid w-full grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">
        <Tasty />
        <Fresh />
      </div>
    </section>
  );
}
