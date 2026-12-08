 "use client";

import { useEffect, useState } from "react";

type GalleryImage = { src: string; alt: string };

export default function GalleryLightbox() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const isOpen = images.length > 0;

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const image = target.closest(".project img") as HTMLImageElement | null;
      const popupLink = target.closest(".project a.image-popup") as HTMLAnchorElement | null;
      if (!image && !popupLink) return;

      const project = (image || popupLink)?.closest(".project");
      const section = project?.closest("section");
      if (!project || !section) return;

      const gallery = Array.from(section.querySelectorAll(".project img"))
        .map((img) => ({ src: (img as HTMLImageElement).currentSrc || (img as HTMLImageElement).src, alt: (img as HTMLImageElement).alt || "Project photograph" }))
        .filter((item) => item.src);
      const clickedImage = image || project.querySelector("img");
      const clickedSrc = clickedImage ? (clickedImage as HTMLImageElement).currentSrc || (clickedImage as HTMLImageElement).src : "";
      const index = Math.max(0, gallery.findIndex((item) => item.src === clickedSrc));
      if (gallery.length === 0) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      setImages(gallery);
      setActiveIndex(index);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setImages([]);
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % images.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, images.length]);

  if (!isOpen) return null;
  const active = images[activeIndex];

  return (
    <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Project image viewer" onClick={() => setImages([])}>
      <button className="gallery-lightbox-close" type="button" aria-label="Close image viewer" onClick={() => setImages([])}>×</button>
      {images.length > 1 && <button className="gallery-lightbox-arrow previous" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setActiveIndex((index) => (index - 1 + images.length) % images.length); }}>‹</button>}
      <figure className="gallery-lightbox-figure" onClick={(event) => event.stopPropagation()}>
        <img src={active.src} alt={active.alt} />
        <figcaption>{active.alt} <span>{activeIndex + 1} / {images.length}</span></figcaption>
      </figure>
      {images.length > 1 && <button className="gallery-lightbox-arrow next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setActiveIndex((index) => (index + 1) % images.length); }}>›</button>}
    </div>
  );
}
