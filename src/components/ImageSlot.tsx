type ImageSlotProps = {
  src?: string;
  alt?: string;
  label: string;
};

export function ImageSlot({ src, alt = "", label }: ImageSlotProps) {
  return (
    <div className="image-slot">
      {src ? <img src={src} alt={alt} /> : <div className="image-placeholder">{label}</div>}
    </div>
  );
}
