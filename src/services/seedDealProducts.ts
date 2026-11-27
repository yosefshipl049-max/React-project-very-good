
import { supabase } from "../lib/supabase";

import card_1 from "../assets/images/6_1.jpg";
import card_2 from "../assets/images/6_2.jpg";
import card_3 from "../assets/images/3_1.jpg";
import card_4 from "../assets/images/9_1.jpg";
import card_5 from "../assets/images/9_2.jpg";
import card_6 from "../assets/images/1_1.jpg";
import card_7 from "../assets/images/1_2.jpg";
import card_8 from "../assets/images/2_1.jpg";
import card_9 from "../assets/images/2_2.jpg";

const products = [
  {
    title: "Fresh Organic Fruits",
    type: "Food",
    weight: "10 kg",
    price: 20,
    old_price: 25,
    discount: "20%",
    status: "SALE",
    image: card_1,
    hoverImage: card_2,
  },
  {
    title: "Fresh Vegetables",
    type: "Food",
    weight: "10 kg",
    price: 15,
    old_price: 20,
    discount: "25%",
    status: "SALE",
    image: card_3,
    hoverImage: null,
  },
  {
    title: "Healthy Fresh Product",
    type: "Food",
    weight: "10 kg",
    price: 30,
    old_price: 35,
    discount: "15%",
    status: null,
    image: card_4,
    hoverImage: card_5,
  },
  {
    title: "Natural Fresh Food",
    type: "Food",
    weight: "10 kg",
    price: 18,
    old_price: 22,
    discount: "18%",
    status: "SALE",
    image: card_6,
    hoverImage: card_7,
  },
  {
    title: "Organic Daily Food",
    type: "Food",
    weight: "10 kg",
    price: 22,
    old_price: 28,
    discount: "20%",
    status: "NEW",
    image: card_8,
    hoverImage: card_9,
  },
];

async function uploadImage(imageUrl: string) {
  const response = await fetch(imageUrl);
  const file = await response.blob();

  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}.jpg`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(fileName, file, { contentType: "image/jpeg" });

  if (error) throw error;

  const { data } = supabase.storage
    .from("product-images")
    .getPublicUrl(fileName);

  return data.publicUrl;
}

export async function seedDealProducts() {
  const { data: existing, error } = await supabase
    .from("products")
    .select("title");

  if (error) throw error;

  const existingTitles = existing.map((product) => product.title);

  const newProducts = products.filter(
    (product) => !existingTitles.includes(product.title)
  );

  for (const product of newProducts) {
    const imageUrl = await uploadImage(product.image);

    const hoverImageUrl = product.hoverImage
      ? await uploadImage(product.hoverImage)
      : null;

    const { error } = await supabase.from("products").insert({
      title: product.title,
      type: product.type,
      weight: product.weight,
      price: product.price,
      old_price: product.old_price,
      discount: product.discount,
      status: product.status,
      image_url: imageUrl,
      hover_image_url: hoverImageUrl,
    });

    if (error) throw error;
  }

  return newProducts.length;
}
