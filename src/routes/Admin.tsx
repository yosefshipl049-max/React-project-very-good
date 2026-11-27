
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaCamera, FaImage } from "react-icons/fa";

import { supabase } from "../lib/supabase";
import {
  addProduct,
  uploadProductImage,
} from "../services/productService";
import { seedDealProducts } from "../services/seedDealProducts";

const ADMIN_ID = "53575f63-3ce8-47a5-8010-e0ca6d33ba7b";

type ProductForm = {
  title: string;
  type: string;
  weight: string;
  price: number;
  oldPrice: number;
  discount: string;
  status: string;
  image: FileList;
  hoverImage: FileList;
};

const inputStyle =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-second outline-none transition-all placeholder:text-gray-400 focus:border-green focus:ring-2 focus:ring-green/10";

const labelStyle = "mb-2 block text-sm font-semibold text-second";

export default function Admin() {
  const navigate = useNavigate();

  const [authorized, setAuthorized] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [seedMessage, setSeedMessage] = useState("");
  const [seeding, setSeeding] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ProductForm>();

  const image = watch("image");
  const hoverImage = watch("hoverImage");

  useEffect(() => {
    let mounted = true;

    async function checkAdmin() {
      const { data, error } = await supabase.auth.getSession();

      if (error || data.session?.user.id !== ADMIN_ID) {
        navigate("/login", { replace: true });
        return;
      }

      if (!mounted) return;

      setAuthorized(true);
      setCheckingAuth(false);
      setSeeding(true);

      try {
        const count = await seedDealProducts();

        if (mounted) {
          setSeedMessage(
            count > 0
              ? `Successfully transferred ${count} products to Supabase!`
              : "All 5 products already exist in Supabase.",
          );
        }
      } catch (error) {
        if (mounted) {
          setSeedMessage(
            error instanceof Error ? error.message : "Migration failed",
          );
        }
      } finally {
        if (mounted) setSeeding(false);
      }
    }

    checkAdmin();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user.id !== ADMIN_ID) {
        navigate("/login", { replace: true });
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [navigate]);

  async function onSubmit(data: ProductForm) {
    setMessage("");
    setSubmitError("");

    try {
      setSaving(true);

      const imageUrl = await uploadProductImage(data.image[0]);

      const hoverImageUrl = data.hoverImage?.[0]
        ? await uploadProductImage(data.hoverImage[0])
        : imageUrl;

      await addProduct({
        title: data.title.trim(),
        type: data.type.trim(),
        weight: data.weight.trim(),
        price: data.price,
        old_price: data.oldPrice,
        discount: data.discount.trim() || null,
        status: data.status,
        image_url: imageUrl,
        hover_image_url: hoverImageUrl,
      });

      setMessage("Product added successfully!");
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    } finally {
      setSaving(false);
    }
  }

  if (checkingAuth) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-4">
        <p className="text-sm font-medium text-second">
          Checking admin access...
        </p>
      </section>
    );
  }

  if (!authorized) return null;

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-green">
            Store Management
          </p>

          <h1 className="text-2xl font-bold text-second sm:text-3xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Add a new product to your store.
          </p>
        </div>

        {seeding && (
          <p className="mb-5 text-sm text-second">
            Transferring products to Supabase...
          </p>
        )}

        {seedMessage && (
          <p className="mb-5 rounded-xl bg-green/5 p-4 text-sm text-green">
            {seedMessage}
          </p>
        )}

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-5 sm:px-8">
            <h2 className="text-lg font-bold text-second">
              Product Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter the product details below.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="p-5 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelStyle}>Product Name</label>

                <input
                  {...register("title", {
                    required: "Product name is required",
                  })}
                  className={inputStyle}
                  placeholder="Enter product name"
                />

                {errors.title && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Category</label>

                <input
                  {...register("type", {
                    required: "Category is required",
                  })}
                  className={inputStyle}
                  placeholder="Enter category"
                />

                {errors.type && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.type.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Weight</label>

                <input
                  {...register("weight", {
                    required: "Weight is required",
                  })}
                  className={inputStyle}
                  placeholder="Enter weight"
                />

                {errors.weight && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.weight.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Price</label>

                <input
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("price", {
                    required: "Price is required",
                    valueAsNumber: true,
                    min: {
                      value: 0,
                      message: "Price cannot be negative",
                    },
                  })}
                  className={inputStyle}
                  placeholder="0.00"
                />

                {errors.price && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.price.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Old Price</label>

                <input
                  type="number"
                  step="0.01"
                  min="0"
                  {...register("oldPrice", {
                    required: "Old price is required",
                    valueAsNumber: true,
                    min: {
                      value: 0,
                      message: "Old price cannot be negative",
                    },
                  })}
                  className={inputStyle}
                  placeholder="0.00"
                />

                {errors.oldPrice && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.oldPrice.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>
                  Discount
                  <span className="ml-2 font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <input
                  {...register("discount")}
                  className={inputStyle}
                  placeholder="Example: 20%"
                />
              </div>

              <div>
                <label className={labelStyle}>Status</label>

                <select
                  {...register("status", {
                    required: "Please select a status",
                  })}
                  className={inputStyle}
                  defaultValue=""
                >
                  <option value="">Select status</option>
                  <option value="SALE">SALE</option>
                  <option value="NEW">NEW</option>
                </select>

                {errors.status && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.status.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-9 border-t border-gray-100 pt-7">
              <h2 className="mb-1 text-lg font-bold text-second">
                Product Images
              </h2>

              <p className="mb-5 text-sm text-gray-500">
                Upload the main image and an optional hover image.
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelStyle}>
                    Main Image
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center transition hover:border-green hover:bg-green/5">
                    <FaCamera className="mb-3 text-2xl text-green" />

                    <span className="text-sm font-semibold text-second">
                      Choose Main Image
                    </span>

                    <span className="mt-1 max-w-full truncate text-xs text-gray-400">
                      {image?.[0]?.name || "PNG, JPG or WEBP"}
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      {...register("image", {
                        required: "Main image is required",
                      })}
                    />
                  </label>

                  {errors.image && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.image.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelStyle}>
                    Hover Image
                    <span className="ml-2 font-normal text-gray-400">
                      (Optional)
                    </span>
                  </label>

                  <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center transition hover:border-green hover:bg-green/5">
                    <FaImage className="mb-3 text-2xl text-green" />

                    <span className="text-sm font-semibold text-second">
                      Choose Hover Image
                    </span>

                    <span className="mt-1 max-w-full truncate text-xs text-gray-400">
                      {hoverImage?.[0]?.name || "Optional image"}
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      {...register("hoverImage")}
                    />
                  </label>
                </div>
              </div>
            </div>

            {submitError && (
              <p className="mt-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {submitError}
              </p>
            )}

            {message && (
              <p className="mt-6 rounded-xl border border-green/20 bg-green/5 px-4 py-3 text-sm text-green">
                {message}
              </p>
            )}

            <div className="mt-8 border-t border-gray-100 pt-6">
              <button
                type="submit"
                disabled={saving}
                className="w-full cursor-pointer rounded-xl bg-green px-6 py-3.5 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-48"
              >
                {saving ? "Adding Product..." : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
