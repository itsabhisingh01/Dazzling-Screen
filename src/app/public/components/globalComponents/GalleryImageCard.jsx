"use client";

import Image from "next/image";

export default function GalleryImage({ src, alt }) {
  return (
    <a
      href={src}
      data-lg-size="1600-1067"
      className="group block h-64 overflow-hidden rounded-xl border cursor-pointer"
    >
      <Image
        src={src}
        alt={alt}
        width={600}
        height={400}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
    </a>
  );
}
