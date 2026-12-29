// Prefer the most specific verified path, independent of Shopify's ordering.
const paths = [
  ["necklaces", "heart-necklaces-and-pendants"],
  ["necklaces", "pendant-necklaces"],
  ["earrings", "hoop-earrings"],
  ["earrings", "drop-and-dangle-earrings"],
  ["bracelets", "cuff-bracelets"],
  ["jewelry-sets"],
  ["necklaces"],
  ["earrings"],
  ["bracelets"],
  ["rings"],
  ["all-jewelry"],
];

export function productBreadcrumbs(collections: { handle: string }[]) {
  const handles = new Set(collections.map(({ handle }) => handle));
  const path = paths.find((candidate) =>
    candidate.every((handle) => handles.has(handle)),
  );
  if (!path) return [];
  return [
    { name: "Home", href: "/" },
    ...path.map((handle) => ({
      name: handle
        .split("-")
        .map((word) =>
          word === "and" ? "&" : word.charAt(0).toUpperCase() + word.slice(1),
        )
        .join(" "),
      href: `/search/${handle}`,
    })),
  ];
}
