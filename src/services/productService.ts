
import { supabase } from "../lib/supabase";

// Get all products
export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

// Upload product image
export async function uploadProductImage(file: File) {
  const fileName = `${Date.now()}-${file.name}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(fileName, file);

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage
    .from("product-images")
    .getPublicUrl(fileName);

  return data.publicUrl;
}

// Add new product
export async function addProduct(product: {
  title: string;
  type: string;
  category?: string | null;
  weight: string;
  price: number;
  old_price: number;
  discount: string | null;
  status: string;
  image_url: string;
  hover_image_url: string;
}) {
  const { data, error } = await supabase
    .from("products")
    .insert([product])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
