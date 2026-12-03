import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

/** ERP → Ecommerce settings → Social media platforms (value → label + icon). */
const PLATFORMS = {
  facebook: { label: "Facebook", Icon: FaFacebookF },
  instagram: { label: "Instagram", Icon: FaInstagram },
  whatsapp: { label: "WhatsApp", Icon: FaWhatsapp },
  x: { label: "X", Icon: FaXTwitter },
  twitter: { label: "X", Icon: FaXTwitter },
  linkedin: { label: "LinkedIn", Icon: FaLinkedinIn },
  youtube: { label: "YouTube", Icon: FaYoutube },
  tiktok: { label: "TikTok", Icon: FaTiktok },
  pinterest: { label: "Pinterest", Icon: FaPinterestP },
};

/** Social rows from the ERP that have a known platform and a link, in the ERP's order. */
export function socialLinks(social) {
  return (Array.isArray(social) ? social : [])
    .slice()
    .sort((a, b) => (Number(a?.sort_order) || 0) - (Number(b?.sort_order) || 0))
    .map((row) => {
      const key = String(row?.platform || "").trim().toLowerCase();
      const url = String(row?.url || "").trim();
      const meta = PLATFORMS[key];
      if (!meta || !url) return null;
      return { key: `${key}-${url}`, url: /^https?:\/\//i.test(url) ? url : `https://${url}`, ...meta };
    })
    .filter(Boolean);
}

/** Icon buttons for the store's social profiles; renders nothing when none are set. */
export function SocialIcons({ social, className, linkClassName, size = 18 }) {
  const links = socialLinks(social);
  if (!links.length) return null;
  return (
    <div className={className}>
      {links.map(({ key, url, label, Icon }) => (
        <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={linkClassName}>
          <Icon size={size} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
