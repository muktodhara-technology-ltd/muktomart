/** Products reuse the `sizes` field as variants (capacity, power or model). */
export const VARIANT_LABELS = {};

export function sizeOptionLabel(size) {
  return VARIANT_LABELS[size] ?? size;
}
