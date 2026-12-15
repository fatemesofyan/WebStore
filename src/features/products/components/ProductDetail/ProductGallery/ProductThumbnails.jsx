import Image from "next/image";

export default function ProductThumbnails({ images, selectedImageId, onSelect, failedIds, onError }) {
  return (
    <div
      role="group"
      aria-label="انتخاب تصویر محصول"
      className="mt-2 sm:mt-3 flex gap-2 overflow-x-auto px-1 pb-1"
    >
      {images.map((image, index) => {
        const isSelected = image.id === selectedImageId;

        return (
          <button
            key={image.id}
            type="button"
            aria-label={`نمایش تصویر ${index + 1}: ${image.label || image.alt}`}
            aria-pressed={isSelected}
            onClick={() => onSelect(image.id)}
            className={`relative size-[60px] shrink-0 overflow-hidden rounded-xl bg-surface-card transition-colors sm:size-20 ${isSelected
                ? "border border-brand-primary after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:border after:border-brand-primary/60"
                : "border border-border-default hover:border-brand-primary"
              } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus`}
          >
            {failedIds.includes(image.id) ? <span className="grid h-full place-items-center text-xs text-text-muted">—</span> : <Image
              src={image.url}
              alt=""
              fill
              sizes="80px"
              className="object-contain"
              style={
                image.rotationDegrees
                  ? { transform: `rotate(${image.rotationDegrees}deg)` }
                  : undefined
              }
              onError={() => onError(image.id)}
            />}
          </button>
        );
      })}
    </div>
  );
}
