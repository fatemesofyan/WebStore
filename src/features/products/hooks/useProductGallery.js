import { useState } from "react";

export default function useProductGallery({ product, controlledFavorite, onToggleFavorite }) {
  const images = product.images;
  const primaryImage = images.find((image) => image.isPrimary) ?? images[0];
  const [selectedId, setSelectedId] = useState(primaryImage?.id);
  const [localFavorite, setLocalFavorite] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [failedIds, setFailedIds] = useState([]);
  const selectedImage = images.find((image) => image.id === selectedId) ?? primaryImage;
  const selectedIndex = images.findIndex((image) => image.id === selectedImage?.id);
  const isFavorite = typeof controlledFavorite === "boolean" ? controlledFavorite : localFavorite;

  function markFailed(id) {
    setFailedIds((ids) => ids.includes(id) ? ids : [...ids, id]);
  }

  function toggleFavorite() {
    if (onToggleFavorite) return onToggleFavorite(product.id);
    if (typeof controlledFavorite !== "boolean") setLocalFavorite((current) => !current);
  }

  async function share() {
    setShareMessage("");
    const data = { title: `${product.brand} ${product.name}`, text: product.shortDescription || product.name, url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(data.url);
      setShareMessage("پیوند محصول کپی شد.");
    } catch {
      setShareMessage("اشتراک‌گذاری یا کپی پیوند انجام نشد.");
    }
  }

  return { images, primaryImage, selectedImage, selectedIndex, setSelectedId, isFavorite, toggleFavorite, share, shareMessage, failedIds, markFailed };
}
