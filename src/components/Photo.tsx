import { photo, type PhotoName } from "../data/photos";

type Props = { name: PhotoName; alt: string; sizes: string; className?: string; priority?: boolean };

/** Fills its parent. The parent sets the size, radius and overflow. */
export function Photo({ name, alt, sizes, className = "", priority = false }: Props) {
  const p = photo(name);
  return (
    <img
      src={p.full}
      srcSet={`${p.small} 640w, ${p.full} ${p.width}w`}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "auto" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={p.focus ? { objectPosition: p.focus } : undefined}
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  );
}
