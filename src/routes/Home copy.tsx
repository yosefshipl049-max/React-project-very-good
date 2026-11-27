import Header from "../common/Header";
import Types from "../components/Types";
import Deal from "../sections/Deal";

export default function Home() {
  return (
    <>
      <div className="px-25">
        <Header />
        <Types/>
        <Deal/>
      </div>
    </>
  );
}
