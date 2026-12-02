import Header from "../common/Header";
import Types from "../components/Types";
import Deal from "../sections/Deal";
import Healthy from "../sections/Healthy";

export default function Home() {
  return (
    <>
      <div>
        <Header />
        <Types/>
        <Deal/>
        <Healthy/>
      </div>
    </>
  );
}
