import Image from "next/image";
import type { ImageSlot } from "@/content/home";

type EditorialImageProps = {
  image: ImageSlot;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function EditorialImage({ image, sizes, priority = false, className = "" }: EditorialImageProps) {
  return (
    <div className={`editorial-image ${className}`}>
      <Image src={image.path} alt={image.alt} fill sizes={sizes} preload={priority} />
    </div>
  );
}
