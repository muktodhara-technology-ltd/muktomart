"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  LuArrowRight,
  LuFileText,
  LuHeart,
  LuMinus,
  LuPlus,
  LuShieldCheck,
  LuTruck,
} from "react-icons/lu";
import { ProductCard } from "@/components/product/product-card";
import { useCart } from "@/contexts/cart-context";
import { useToast } from "@/contexts/toast-context";
import { useWishlist } from "@/contexts/wishlist-context";
import { buildShopEditHref, shopHrefForCategory } from "@/data/shop-edits";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/contexts/store-context";
import { priceFor } from "@/lib/products";
import { sizeOptionLabel } from "@/lib/size-chart";
import "./product-detail.css";

const TRUST = [
  { icon: LuShieldCheck, label: "100% genuine" },
  { icon: LuFileText, label: "Written warranty" },
  { icon: LuTruck, label: "Fast delivery" },
];

export function ProductDetail({ product, related }) {
  const router = useRouter();
  const { getCategoryLabel, settings } = useStore();
  const { addItem, closeCart } = useCart();
  const { showToast } = useToast();
  const { toggleItem, isWishlisted, ready } = useWishlist();
  const images = product.images ?? [];
  const sizes = product.sizes ?? [];
  const colors = product.colors ?? [];
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState(sizes[0] ?? "");
  const [color, setColor] = useState(colors[0]?.name ?? "");
  const [quantity, setQuantity] = useState(1);

  const category = product.categoryName || getCategoryLabel(product.category);
  const unitPrice = priceFor(product, size, color);
  const onSale = product.compareAtPrice != null && product.compareAtPrice > product.price;
  const saving = onSale ? Math.round((1 - product.price / product.compareAtPrice) * 100) : 0;
  const wishlisted = ready && isWishlisted(product.id);
  const tags = [
    product.tags?.includes("featured") && "Best seller",
    product.tags?.includes("new") && "New",
  ].filter(Boolean);
  const sku = product.code || product.id;

  const add = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: unitPrice,
      compareAtPrice: product.compareAtPrice,
      currency: product.currency,
      image: images[0],
      size,
      color,
      quantity,
    });
  };

  const addToCart = () => {
    add();
    showToast(`${product.name} added to your cart`);
  };

  const buyNow = () => {
    add();
    closeCart();
    router.push("/checkout");
  };

  return (
    <div className="pdp">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          <Link href="/shop">Shop</Link>
          <span aria-hidden>/</span>
          <Link href={shopHrefForCategory(product.category)}>{category}</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pdp-grid">
          {/* Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-main">
              {images[imageIndex] ? <img src={images[imageIndex]} alt={product.name} /> : null}
              <div className="badges">
                {tags.map((t) => <span key={t} className="tag">{t}</span>)}
                {onSale && <span className="off">-{saving}%</span>}
              </div>
            </div>
            {images.length > 1 && (
              <div className="pdp-thumbs" role="group" aria-label="Product photos">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Photo ${i + 1}`}
                    aria-pressed={i === imageIndex}
                    onClick={() => setImageIndex(i)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="pdp-info">
            <span className="kicker">{category}</span>
            <h1>{product.name}</h1>
            <p className="lead">{product.description}</p>

            <div className="pdp-price">
              <b>{formatPrice(unitPrice, product.currency)}</b>
              {onSale && <s>{formatPrice(product.compareAtPrice, product.currency)}</s>}
              {onSale && <span className="save">Save {saving}%</span>}
            </div>

            <ul className="pdp-trust">
              {TRUST.map(({ icon: Icon, label }) => (
                <li key={label}><span className="ico"><Icon size={18} aria-hidden /></span>{label}</li>
              ))}
            </ul>

            {sizes.length > 0 && (
              <fieldset className="pdp-opts">
                <legend>Variant</legend>
                <div className="chips">
                  {sizes.map((s) => (
                    <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)}>
                      {sizeOptionLabel(s)}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {colors.length > 0 && (
              <fieldset className="pdp-opts">
                <legend>Colour</legend>
                <div className="chips">
                  {colors.map((c) => (
                    <button key={c.name} type="button" aria-pressed={c.name === color} onClick={() => setColor(c.name)}>
                      <i style={{ background: c.hex }} aria-hidden />
                      {c.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="pdp-actions">
              <div className="pdp-qty">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                  <LuMinus size={16} aria-hidden />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((q) => q + 1)}>
                  <LuPlus size={16} aria-hidden />
                </button>
              </div>
              <button type="button" className="pdp-btn pdp-btn-accent" onClick={addToCart}>
                <LuPlus size={18} aria-hidden />
                Add to cart · {formatPrice(unitPrice * quantity, product.currency)}
              </button>
              <button
                type="button"
                className="pdp-btn pdp-btn-ghost"
                aria-pressed={wishlisted}
                onClick={() =>
                  toggleItem({
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    price: product.price,
                    currency: product.currency,
                    image: images[0],
                  })
                }
              >
                <LuHeart size={18} fill={wishlisted ? "currentColor" : "none"} aria-hidden />
                {wishlisted ? "Saved" : "Save"}
              </button>
            </div>
            <button type="button" className="pdp-btn pdp-btn-ink" onClick={buyNow}>
              Buy now
            </button>

            <dl className="pdp-meta">
              <div><dt>Selected</dt><dd>{[size && sizeOptionLabel(size), color].filter(Boolean).join(" · ")}</dd></div>
              <div><dt>Category</dt><dd><Link href={shopHrefForCategory(product.category)}>{category}</Link></dd></div>
              <div><dt>SKU</dt><dd>{sku}</dd></div>
            </dl>

            <section className="pdp-panel">
              <h2>Why buy from {settings.storeName}</h2>
              <ul>
                <li>Genuine product with the warranty period written on the memo</li>
                <li>Checked at our Halishahar store before it ships</li>
                <li>Cash on delivery anywhere in Bangladesh</li>
                <li>Faulty on arrival? Replaced within 7 days</li>
              </ul>
            </section>

            <section className="pdp-panel">
              <h2>Delivery &amp; support</h2>
              <ul>
                <li>Chittagong city within 24 hours · ৳70 (free over ৳5,000)</li>
                <li>Rest of Bangladesh in 2–4 days · ৳130</li>
                {settings.phone ? (
                  <li>
                    Questions before you buy? Call <a href={settings.phoneHref}>{settings.phone}</a>
                  </li>
                ) : null}
              </ul>
            </section>
          </div>
        </div>

        {related.length > 0 && (
          <section className="pdp-related" aria-labelledby="related">
            <div className="sec-head">
              <div>
                <span className="kicker">You may also like</span>
                <h2 id="related">Related accessories</h2>
              </div>
              <Link href={shopHrefForCategory(product.category)} className="more">
                More in {category} <LuArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <ul className="pdp-related-grid">
              {related.map((p) => (
                <li key={p.id}><ProductCard product={p} /></li>
              ))}
            </ul>
            <p className="pdp-offers">
              <Link href={buildShopEditHref("sale")}>
                See this week&apos;s offers <LuArrowRight size={16} aria-hidden />
              </Link>
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
