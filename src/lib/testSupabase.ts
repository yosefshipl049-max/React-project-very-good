import { supabase } from "./supabase";

async function testConnection() {
  const { data, error } = await supabase
    .from("products")
    .select("*");

  if (error) {
    console.log("Error:", error.message);
    return;
  }

  console.log("Products:", data);
}

testConnection();