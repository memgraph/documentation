// Product icon tiles from the docs homepage design (Figma "Web 2026", 07 · Docs homepage).
// Light mode: the colored mark on a light tile. Dark mode: the white mark on the
// product's gradient tile (Memgraph DB: Figma node 2409:3949). 40 px on the homepage cards, 32 px in the switcher menu;
// other sizes scale the 40 px tile.

export type ProductKey = "db" | "zero" | "lore";

const GRADIENTS: Record<ProductKey, string> = {
  db: "linear-gradient(117deg, #FFC500 0%, #DD2222 50.5%, #8C0082 100%)",
  zero: "linear-gradient(117deg, #FF0097 0%, #DD2222 50%, #8C0082 100%)",
  lore: "linear-gradient(117deg, #FFC500 0%, #C24E10 31.3%, #DD2222 68.3%, #8C0082 100%)",
};

// Mark position inside a 40 px tile, in px, as in the design: [left, top, width, height].
const LIGHT_MARK: Record<ProductKey, [number, number, number, number]> = {
  db: [7, 9.97, 24, 18.066],
  zero: [7.2, 7, 23.607, 24],
  lore: [8.78, 7, 20.444, 24],
};
const DARK_MARK: Record<ProductKey, [number, number, number, number]> = {
  db: [6.09, 9.47, 27.806, 20.931],
  zero: [5.6, 5.44, 28.8, 28.96],
  lore: [6.4, 4, 27.259, 32],
};

// The light Zero mark comes from Figma as four layers, placed as in the design (insets in %).
const ZERO_LAYERS: [string, string][] = [
  ["zero-leg0", "1.15% 15.12% 21.25% 38.5%"],
  ["zero-leg1", "58.69% 12.52% 4.87% 17.41%"],
  ["zero-leg2", "7.61% 41.41% 18.69% 11.26%"],
  ["zero-cap", "1.15% 38.5% 76.23% 38.5%"],
];

const box = ([left, top, width, height]: number[], scale: number) => ({
  left: left * scale,
  top: top * scale,
  width: width * scale,
  height: height * scale,
});

export default function ProductIcon({ product, size = 40 }: { product: ProductKey; size?: number }) {
  const scale = size / 40;
  // The design has a second, smaller export of each mark for the 32 px switcher tiles.
  const small = size <= 32;
  return (
    <span className="product-icon relative block shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      {/* Light mode */}
      <span
        className="absolute inset-0 overflow-hidden border border-solid border-[#E6E1DB] bg-[#FAF9F8] dark:hidden"
        style={{ borderRadius: 4 * scale, borderWidth: scale }}
      >
        {product === "zero" ? (
          <span className="absolute" style={box(LIGHT_MARK.zero, scale)}>
            {ZERO_LAYERS.map(([file, inset]) => (
              <span key={file} className="absolute" style={{ inset }}>
                <img src={`/docs/docs-home/${file}.svg`} alt="" className="absolute inset-0 block h-full w-full max-w-none" />
              </span>
            ))}
          </span>
        ) : (
          <img
            src={`/docs/docs-home/mark-${product}${small ? "-small" : ""}.svg`}
            alt=""
            className="absolute block max-w-none"
            style={box(LIGHT_MARK[product], scale)}
          />
        )}
      </span>
      {/* Dark mode */}
      <span className="absolute inset-0 hidden overflow-hidden dark:block" style={{ borderRadius: 3.2 * scale, backgroundImage: GRADIENTS[product] }}>
        <img src={`/docs/docs-home/mark-${product}-white.svg`} alt="" className="absolute block max-w-none" style={box(DARK_MARK[product], scale)} />
      </span>
    </span>
  );
}
