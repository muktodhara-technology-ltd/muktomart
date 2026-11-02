/**
 * Catalogue helpers. Products and categories come from the ERP API
 * (server: loadStore(), client: useStore()); these work on either.
 */

export function getProductBySlug(products, slug) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getNewArrivals(products, limit = 4) {
  return products.filter((p) => p.tags?.includes("new")).slice(0, limit);
}

export function getCategoryLabel(categories, categoryId) {
  const c = categories.find((x) => x.id === categoryId);
  return c?.label ?? categoryId;
}

/** The ERP variation matching the chosen size / colour, if the product has variations. */
export function findVariation(product, size, color) {
  const rows = product?.variations ?? [];
  if (rows.length === 0) return null;
  return (
    rows.find((v) => {
      const attrs = v.attributes ?? {};
      const sizeOk = !product.sizeAttribute || !size || attrs[product.sizeAttribute] === size;
      const colorOk = !product.colorAttribute || !color || attrs[product.colorAttribute] === color;
      return sizeOk && colorOk;
    }) ?? null
  );
}

/** Price for a size / colour: the variation's own price when it has one. */
export function priceFor(product, size, color) {
  const variation = findVariation(product, size, color);
  return variation && variation.price > 0 ? variation.price : product.price;
}
