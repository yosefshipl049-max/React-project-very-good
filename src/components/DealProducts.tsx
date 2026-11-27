
import type { ShopProduct } from "../context/ShopContext";

import card_1 from "../assets/images/6_1.jpg";
import card_2 from "../assets/images/6_2.jpg";
import card_3 from "../assets/images/3_1.jpg";
import card_4 from "../assets/images/9_1.jpg";
import card_5 from "../assets/images/9_2.jpg";
import card_6 from "../assets/images/1_1.jpg";
import card_7 from "../assets/images/1_2.jpg";
import card_8 from "../assets/images/2_1.jpg";
import card_9 from "../assets/images/2_2.jpg";

const DealProducts: ShopProduct[] = [
  {
    id: 1,
    image: card_1,
    hoverImage: card_2,
    status: "SALE",
    type: "Food",
    title: "Fresh Organic Fruits",
    weight: "10 kg",
    price: "$20.00",
    oldPrice: "$25.00",
    discount: "20%",
  },
  {
    id: 2,
    image: card_3,
    hoverImage: null,
    status: "SALE",
    type: "Food",
    title: "Fresh Vegetables",
    weight: "10 kg",
    price: "$15.00",
    oldPrice: "$20.00",
    discount: "25%",
  },
  {
    id: 3,
    image: card_4,
    hoverImage: card_5,
    status: null,
    type: "Food",
    title: "Healthy Fresh Product",
    weight: "10 kg",
    price: "$30.00",
    oldPrice: "$35.00",
    discount: "15%",
  },
  {
    id: 4,
    image: card_6,
    hoverImage: card_7,
    status: "SALE",
    type: "Food",
    title: "Natural Fresh Food",
    weight: "10 kg",
    price: "$18.00",
    oldPrice: "$22.00",
    discount: "18%",
  },
  {
    id: 5,
    image: card_8,
    hoverImage: card_9,
    status: "NEW",
    type: "Food",
    title: "Organic Daily Food",
    weight: "10 kg",
    price: "$22.00",
    oldPrice: "$28.00",
    discount: "20%",
  },
];

export default DealProducts;
