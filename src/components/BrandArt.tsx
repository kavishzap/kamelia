type ArtProps = {
  /** Sets size, position and colour (via `bg-*`) */
  className?: string;
  style?: React.CSSProperties;
};

function maskStyle(src: string): React.CSSProperties {
  const value = `url(${src}) bottom / contain no-repeat`;
  return { mask: value, WebkitMask: value };
}

/** Lily drawing from the Kamellia logo. Flat along its base, so sit it on an edge. */
export function Lily({ className = "", style }: ArtProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none aspect-[1556/856] ${className}`}
      style={{ ...maskStyle("/lily.webp"), ...style }}
    />
  );
}

/** "Kamellia" lettering from the logo. */
export function Wordmark({ className = "" }: ArtProps) {
  return (
    <span
      role="img"
      aria-label="Kamellia"
      className={`block aspect-[870/170] ${className}`}
      style={maskStyle("/wordmark.webp")}
    />
  );
}
