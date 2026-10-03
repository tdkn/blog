import type { ImageProps } from "next/image";
import NextImage from "next/image";

interface CustomImageProps extends Omit<ImageProps, "alt"> {
  alt?: string;
  caption?: string;
}

const Image = ({ alt, caption, ...otherProps }: CustomImageProps) => {
  const safeAlt = alt ?? "";
  const displayCaption = caption ?? safeAlt;

  return (
    <figure className="flex flex-col gap-2">
      <NextImage
        alt={safeAlt}
        className="rounded-lg bg-muted ring-1 ring-border [filter:var(--image-filter)]"
        sizes="(min-width: 768px) 680px, 100vw"
        style={{ height: "auto", width: "100%" }}
        {...otherProps}
      />
      {displayCaption && (
        <figcaption className="text-sm leading-[1.7] tracking-normal text-subtle">
          {displayCaption}
        </figcaption>
      )}
    </figure>
  );
};

export { Image };
