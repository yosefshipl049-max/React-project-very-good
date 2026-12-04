import Header from "../common/Header";
import Types from "../components/Types";
import Deal from "../sections/Deal";
import Fastfood from "../sections/Fastfood";
import Healthy from "../sections/Healthy";
import HealthyProduct from "../sections/HealthyProduct";
import ProductShowcase from "../sections/ProductShowcase";
import Support from "../sections/Support";

export default function Home() {
  return (
    <>
        <Header />
        <Types/>
        <Deal/>
        <Healthy/>
        <HealthyProduct/>
        <Fastfood/>
        <Support/>
        <ProductShowcase/>
    </>
  );
}
