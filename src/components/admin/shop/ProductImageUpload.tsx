import { ImagePlus, Loader2, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { deleteProductImage, uploadProductImage } from "@/lib/shop";

type ProductImageUploadProps = {
  value: string;
  onChange: (url: string) => void;
};

export function ProductImageUpload({
  value,
  onChange,
}: ProductImageUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      toast.error("Image must be less than 3MB");
      return;
    }

    setUploading(true);

    try {
      const imageUrl = await uploadProductImage(file);
      onChange(imageUrl);
      toast.success("Product image uploaded");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Image upload failed"
      );
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  async function handleRemoveImage() {
    if (!value) return;

    const confirmed = window.confirm("Remove this product image?");

    if (!confirmed) return;

    try {
      await deleteProductImage(value);
      onChange("");
      toast.success("Product image removed");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Image remove failed"
      );
    }
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">Product image</label>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="overflow-hidden rounded-[24px] border border-[#27187E]/10 bg-[#f7f7ff]">
          <div className="relative h-64 overflow-hidden bg-[#f7f7ff]">
            <img
              src={value}
              alt="Product preview"
              className="h-full w-full object-cover"
            />

            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-white text-red-600 shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition hover:bg-red-50"
              aria-label="Remove product image"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="truncate text-xs text-[#625d6f]">{value}</p>

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#27187E]/12 bg-white px-4 py-2.5 text-sm font-semibold text-[#27187E] transition hover:bg-[#27187E]/5 disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ImagePlus className="size-4" />
              )}
              Change image
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex h-64 w-full flex-col items-center justify-center rounded-[24px] border border-dashed border-[#27187E]/20 bg-[#f7f7ff] px-6 text-center transition hover:border-[#27187E]/40 hover:bg-[#27187E]/[0.03] disabled:opacity-60"
        >
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-[#27187E] shadow-[0_12px_35px_rgba(39,24,126,0.08)]">
            {uploading ? (
              <Loader2 className="size-6 animate-spin" />
            ) : (
              <ImagePlus className="size-6" />
            )}
          </span>

          <span className="mt-4 text-sm font-bold text-[#17151f]">
            {uploading ? "Uploading image..." : "Upload product image"}
          </span>

          <span className="mt-2 max-w-xs text-xs leading-5 text-[#625d6f]">
            Use JPG, PNG, or WebP. Maximum file size 3MB.
          </span>
        </button>
      )}
    </div>
  );
}