import { useLocation, useParams } from "react-router-dom";
import type { ShopProduct } from "../context/ShopContext";

export default function ProductDetails() {
  const { state } = useLocation();
  const { id } = useParams();

  const product = state?.product as ShopProduct | undefined;

  if (!product || product.id !== Number(id)) {
    return <div>Product not found</div>;
  }

  return (
    <section className="container mx-auto py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        <div>
          <img
            src={product.image}
            alt={product.title}
            className="w-full rounded-xl"
          />
        </div>

        <div>
          <p className="text-green mb-3">{product.type}</p>

          <h1 className="text-3xl font-bold text-second mb-4">
            {product.title}
          </h1>

          <p className="text-gray-500 mb-4">
            Weight: {product.weight}
          </p>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-green text-2xl font-bold">
              {product.price}
            </span>

            <span className="text-gray-400 line-through">
              {product.oldPrice}
            </span>
          </div>

          <p className="text-red-500 mb-6">
            Discount: {product.discount}
          </p>
        </div>

      </div>
    </section>
  );
}