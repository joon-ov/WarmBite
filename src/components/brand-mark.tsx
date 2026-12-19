/** Decorative sun-and-planet mark for the site logo. Motion is CSS-only. */
export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-orbit">
        <span className="brand-planet" />
      </span>
      <span className="brand-sun" />
    </span>
  );
}
