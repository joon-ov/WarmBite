"use client";

import Image from "next/image";
import { useState } from "react";
import { productImages } from "@/lib/product";

export function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = productImages[activeIndex];

  return (
    <div className="gallery">
      <div className="gallery-stage">
        <div className="gallery-halo" aria-hidden="true" />
        <div className="gallery-grid" aria-hidden="true" />
        <span className="gallery-wordmark" aria-hidden="true">WARM</span>

        {productImages.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className={`gallery-image fit-${image.fit}${index === activeIndex ? " is-active" : ""}`}
            aria-hidden={index !== activeIndex}
            priority={index === 0}
          />
        ))}

        <div className="gallery-hud" aria-hidden="true">
          <span className="hud-dot" />
          <span>55°C · READY</span>
        </div>

        <div className="gallery-caption">
          <span className="gallery-count">
            {String(activeIndex + 1).padStart(2, "0")} / {String(productImages.length).padStart(2, "0")}
          </span>
          <span>{active.caption}</span>
        </div>
      </div>

      <div className="gallery-thumbs" role="group" aria-label="Product photos">
        {productImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className={`gallery-thumb${index === activeIndex ? " is-active" : ""}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${image.label}`}
            aria-pressed={index === activeIndex}
          >
            <Image src={image.src} alt="" fill sizes="80px" className={`thumb-image fit-${image.fit}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
