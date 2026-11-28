"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductDetailsSlider({ imgs }: { imgs?: string[] }) {
  const [image, setImg] = useState(0);
  const images = imgs?.filter(Boolean) ?? [];

  if (images.length === 0) {
    return (
      <div className="grid aspect-square w-full place-items-center rounded-[22px] border border-[#e4e7ec] bg-white text-sm text-[#8a929f]">
        No images available
      </div>
    );
  }

  const activeImage = images[Math.min(image, images.length - 1)];

  return (
    <>
      <div className="flex flex-col gap-3">
        <div className="relative order-1 overflow-hidden rounded-[22px] border border-[#e4e7ec] bg-white">
          <Image
            src={activeImage}
            alt="item image"
            width={300}
            height={300}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="order-2 grid grid-cols-4 gap-2">
          {images.map((img: string, index) => {
            return (
              <div
                onClick={() => {
                  setImg(index);
                }}
                key={index}
                className={`overflow-hidden cursor-pointer rounded-xl ${index == image ? "border-[#E3BB70]" : "border-transparent hover:border-[#c9d7f2]"} border-2 bg-white p-1.5 transition-colors `}
                aria-label="Show main product image"
              >
                <Image
                  src={img}
                  width={200}
                  height={200}
                  alt="product image"
                  className="aspect-square w-full rounded-lg object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
