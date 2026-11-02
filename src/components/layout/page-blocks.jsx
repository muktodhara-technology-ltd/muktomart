/* eslint-disable @next/next/no-img-element */
/**
 * Renders a Website Pages block list (ERP → Ecommerce → Website Pages, same block
 * shapes as the ERP BlockEditor). Text is rendered as text, never as HTML.
 */

const ALIGN = { start: "text-left", center: "text-center", end: "text-right" };

/** Only web, mail, phone and same-site links. */
function safeUrl(value) {
  const url = String(value ?? "").trim();
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/))/i.test(url) ? url : "";
}

function videoEmbed(url) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return null;
}

function mapEmbed(url) {
  return /^https:\/\/(www\.)?google\.[a-z.]+\/maps/i.test(url) || /^https:\/\/maps\.google\./i.test(url)
    ? url
    : null;
}

const LIST_STYLE = {
  disc: "disc",
  circle: "circle",
  square: "square",
  decimal: "decimal",
  "decimal-zero": "decimal-leading-zero",
  "lower-alpha": "lower-alpha",
  "upper-alpha": "upper-alpha",
  "lower-roman": "lower-roman",
  "upper-roman": "upper-roman",
};

function List({ block }) {
  const items = (block.items ?? []).map((i) => String(i ?? "").trim()).filter(Boolean);
  if (!items.length) return null;
  const numbered = block.type === "numbers";
  const Tag = numbered ? "ol" : "ul";
  const style = block.listStyle ?? (numbered ? "decimal" : "disc");
  if (style === "dash") {
    return (
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden>–</span>
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <Tag className="space-y-1.5 pl-5" style={{ listStyleType: LIST_STYLE[style] ?? (numbered ? "decimal" : "disc") }}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  );
}

function Block({ block }) {
  const text = String(block.text ?? "").trim();
  const extra = String(block.extra ?? "").trim();
  const items = Array.isArray(block.items) ? block.items : [];

  switch (block.type) {
    case "heading":
      return text ? <h2 className="pt-2 text-xl font-bold text-stone-900 sm:text-2xl">{text}</h2> : null;
    case "subheading":
      return text ? <h3 className="text-lg font-semibold text-stone-900">{text}</h3> : null;
    case "paragraph":
      return text ? <p className="whitespace-pre-line">{text}</p> : null;
    case "bullets":
    case "numbers":
      return <List block={block} />;
    case "quote":
      return text ? (
        <blockquote className="border-l-4 border-[var(--primary)] pl-4 italic text-stone-800">
          <p>“{text}”</p>
          {extra ? <footer className="mt-1 text-sm not-italic text-stone-500">— {extra}</footer> : null}
        </blockquote>
      ) : null;
    case "callout":
      return text ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-medium text-amber-900">{text}</p>
      ) : null;
    case "image": {
      const src = safeUrl(block.image ?? block.preview);
      if (!src) return null;
      return (
        <figure>
          <img src={src} alt={extra || text} className="w-full rounded-2xl object-cover" loading="lazy" />
          {extra || text ? <figcaption className="mt-2 text-center text-sm text-stone-500">{extra || text}</figcaption> : null}
        </figure>
      );
    }
    case "gallery": {
      const photos = (block.gallery ?? []).map((g) => safeUrl(g?.image ?? g?.preview)).filter(Boolean);
      if (!photos.length) return null;
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((src, i) => (
            <img key={i} src={src} alt="" className="aspect-square w-full rounded-xl object-cover" loading="lazy" />
          ))}
        </div>
      );
    }
    case "video": {
      const url = safeUrl(text);
      if (!url) return null;
      const embed = videoEmbed(url);
      return (
        <figure>
          {embed ? (
            <div className="aspect-video overflow-hidden rounded-2xl bg-stone-900">
              <iframe
                src={embed}
                title={extra || "Video"}
                className="h-full w-full"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : (
            <a href={url} target="_blank" rel="noreferrer" className="font-semibold text-[var(--primary)] underline">
              Watch the video
            </a>
          )}
          {extra ? <figcaption className="mt-2 text-center text-sm text-stone-500">{extra}</figcaption> : null}
        </figure>
      );
    }
    case "map": {
      const url = safeUrl(text);
      if (!url) return null;
      const embed = mapEmbed(url);
      return (
        <figure>
          {embed ? (
            <iframe src={embed} title={extra || "Map"} className="h-80 w-full rounded-2xl border-0" loading="lazy" />
          ) : (
            <a href={url} target="_blank" rel="noreferrer" className="font-semibold text-[var(--primary)] underline">
              Open the map
            </a>
          )}
          {extra ? <figcaption className="mt-2 text-center text-sm text-stone-500">{extra}</figcaption> : null}
        </figure>
      );
    }
    case "file":
    case "link": {
      const href = safeUrl(extra);
      if (!href) return null;
      const label = text || block.fileName || (block.type === "file" ? "Download" : href);
      return (
        <p>
          <a
            href={href}
            target={/^https?:/i.test(href) ? "_blank" : undefined}
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white no-underline"
          >
            {label}
          </a>
        </p>
      );
    }
    case "table": {
      const rows = Array.isArray(block.rows) ? block.rows.filter((r) => Array.isArray(r)) : [];
      if (!rows.length) return null;
      const [head, ...body] = rows;
      return (
        <div className="overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50">
              <tr>
                {head.map((cell, i) => (
                  <th key={i} className="px-4 py-2.5 font-semibold text-stone-900">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r} className="border-t border-stone-100">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-2.5">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "faq": {
      const faqs = items.filter((i) => i?.q);
      if (!faqs.length) return null;
      return (
        <div className="space-y-2">
          {faqs.map((f, i) => (
            <details key={i} className="rounded-xl border border-stone-200 bg-white px-4 py-3">
              <summary className="cursor-pointer font-semibold text-stone-900">{f.q}</summary>
              {f.a ? <p className="mt-2 whitespace-pre-line text-stone-600">{f.a}</p> : null}
            </details>
          ))}
        </div>
      );
    }
    case "stats": {
      const stats = items.filter((i) => i?.value || i?.label);
      if (!stats.length) return null;
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={i} className="rounded-xl border border-stone-200 bg-white px-4 py-3 text-center">
              <p className="text-2xl font-bold text-[var(--primary)]">{s.value}</p>
              <p className="text-sm text-stone-500">{s.label}</p>
            </div>
          ))}
        </div>
      );
    }
    case "timeline": {
      const rows = items.filter((i) => i?.year || i?.text);
      if (!rows.length) return null;
      return (
        <ol className="space-y-3 border-l-2 border-stone-200 pl-5">
          {rows.map((row, i) => (
            <li key={i}>
              <p className="font-bold text-[var(--primary)]">{row.year}</p>
              <p>{row.text}</p>
            </li>
          ))}
        </ol>
      );
    }
    case "contact": {
      const rows = items.filter((i) => i?.value);
      if (!rows.length) return null;
      return (
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          {text ? <h3 className="mb-2 font-semibold text-stone-900">{text}</h3> : null}
          <dl className="space-y-1.5">
            {rows.map((row, i) => (
              <div key={i} className="flex gap-2">
                <dt className="min-w-20 font-medium text-stone-500">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    }
    case "divider":
      return <hr className="border-stone-200" />;
    default:
      return text ? <p>{text}</p> : null;
  }
}

function Aligned({ block }) {
  const el = <Block block={block} />;
  const cls = ALIGN[block.align];
  return cls ? <div className={cls}>{el}</div> : el;
}

/** Numbered sections ("clause" blocks) wrap the blocks that follow them. */
export function PageBlocks({ blocks }) {
  const out = [];
  let clause = null;
  let number = 0;
  const flush = () => {
    if (clause) {
      out.push(
        <section key={`clause-${clause.number}`} className="space-y-4">
          <h2 className="pt-2 text-xl font-bold text-stone-900 sm:text-2xl">
            <span className="mr-2 text-[var(--primary)]">{clause.number}.</span>
            {clause.title}
          </h2>
          {clause.body}
        </section>,
      );
    }
    clause = null;
  };

  blocks.forEach((block, i) => {
    if (!block || typeof block !== "object") return;
    if (block.type === "clause") {
      flush();
      const title = String(block.text ?? "").trim();
      if (!title) return;
      number += 1;
      clause = { number, title, body: [] };
      return;
    }
    const el = <Aligned key={i} block={block} />;
    if (clause) clause.body.push(el);
    else out.push(el);
  });
  flush();

  return <div className="space-y-4">{out}</div>;
}
