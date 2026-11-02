"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { LuHeart, LuPackage, LuPlus } from "react-icons/lu";
import { useCart } from "@/contexts/cart-context";
import { useToast } from "@/contexts/toast-context";
import { useWishlist } from "@/contexts/wishlist-context";
import { formatPrice } from "@/lib/format";
import { sizeOptionLabel } from "@/lib/size-chart";
import "./product-card.css";

function CardImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  // The image may have failed before hydration attached onError.
  const checkLoaded = (img) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  };

  if (failed || !src) return null;
  return <img ref={checkLoaded} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

/**
 * Product card used by every product grid on the site. The photo and name open
 * the product page; "Add" puts the first variant and colour straight in the cart.
 */
export function ProductCard({ product }) {
  const { toggleItem, isWishlisted, ready } = useWishlist();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const href = `/products/${product.slug}`;
  const wishlisted = ready && isWishlisted(product.id);
  const onSale = product.compareAtPrice != null && product.compareAtPrice > product.price;
  const tag = product.tags?.includes("featured")
    ? "Best seller"
    : product.tags?.includes("new")
      ? "New"
      : null;
  const addToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      currency: product.currency,
      image: product.images?.[0],
      size: product.sizes?.[0] ?? "",
      color: product.colors?.[0]?.name ?? "",
      quantity: 1,
    });
    showToast(`${product.name} added to your cart`);
  };

  return (
    <article className="mm-card">
      <div className="ph">
        <Link href={href} className="ph-btn" aria-label={`View ${product.name}`}>
          <CardImage src={product.images?.[0]} alt={product.name} />
        </Link>
        {tag && <span className="tag">{tag}</span>}
        {onSale && <span className="off">-{Math.round((1 - product.price / product.compareAtPrice) * 100)}%</span>}
        <button
          type="button"
          className="fav"
          aria-pressed={wishlisted}
          aria-label={wishlisted ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}
          onClick={() =>
            toggleItem({
              productId: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              currency: product.currency,
              image: product.images?.[0],
            })
          }
        >
          <LuHeart size={18} strokeWidth={2} fill={wishlisted ? "currentColor" : "none"} aria-hidden />
        </button>
      </div>
      <div className="body">
        <h3><Link href={href}>{product.name}</Link></h3>
        <span className="spec">{product.description}</span>
        {product.sizes?.length > 0 && (
          <span className="variants">
            <LuPackage size={14} aria-hidden />
            {product.sizes.map(sizeOptionLabel).join(" · ")}
          </span>
        )}
        <div className="buy">
          <div className="price">
            <b>{formatPrice(product.price, product.currency)}</b>
            {onSale && <s>{formatPrice(product.compareAtPrice, product.currency)}</s>}
          </div>
          <button type="button" className="add" onClick={addToCart} aria-label={`Add ${product.name} to cart`}>
            <LuPlus size={18} strokeWidth={2.4} aria-hidden />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="mm-card is-skeleton" aria-hidden>
      <div className="ph sk" />
      <div className="body">
        <div className="sk" style={{ height: 12, width: "40%" }} />
        <div className="sk" style={{ height: 20, width: "80%" }} />
        <div className="buy">
          <div className="sk" style={{ height: 22, width: 70 }} />
          <div className="sk" style={{ height: 42, width: 76, borderRadius: 999 }} />
        </div>
      </div>
    </div>
  );
}
