"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { toPersianDigits } from "@/lib/format";
import { isSvgPath } from "@/lib/image";
import type { Product } from "@/lib/types";

type PhotoProps = Pick<Product, "images" | "name" | "icon"> & { gallery?: boolean };

function Photo({ src, alt, sizes, main, onFailure }: {
  src: string;
  alt: string;
  sizes: string;
  main?: boolean;
  onFailure: () => void;
}) {
  const [original, setOriginal] = useState(isSvgPath(src));

  return (
    <Image
      key={original ? "original" : "optimized"}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={main ? "eager" : "lazy"}
      unoptimized={original}
      onError={() => {
        // The optimizer can time out even when the WordPress original is available.
        if (!original) setOriginal(true);
        else onFailure();
      }}
    />
  );
}

export function ProductPhotos({ images, name, icon, gallery = false }: PhotoProps) {
  const [selected, setSelected] = useState<string>();
  const [failed, setFailed] = useState<string[]>([]);
  const available = images.filter((src) => !failed.includes(src));
  const current = selected && available.includes(selected) ? selected : available[0];
  function discard(src: string) {
    setFailed((previous) => previous.includes(src) ? previous : [...previous, src]);
  }

  const photo = current ? (
    <Photo
      key={current}
      src={current}
      alt={name}
      main={gallery}
      sizes={gallery
        ? "(max-width: 1080px) 94vw, (max-width: 1280px) 45vw, 550px"
        : "(max-width: 1080px) 46vw, (max-width: 1280px) 25vw, 300px"}
      onFailure={() => discard(current)}
    />
  ) : (
    <span className="product-photo-missing">
      <Icon name={icon} />
      تصویر موجود نیست
    </span>
  );

  if (!gallery) return photo;

  return (
    <div className="bracket">
      <div className="gallery-main">{photo}</div>
      {available.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label="تصاویر محصول">
          {available.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`نمایش تصویر ${toPersianDigits(index + 1)} از ${toPersianDigits(available.length)}`}
              aria-pressed={src === current}
              onClick={() => setSelected(src)}
            >
              <Photo src={src} alt="" sizes="70px" onFailure={() => discard(src)} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
