import { Anek_Bangla, Hind_Siliguri } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Providers } from "@/components/providers";
import { loadStore } from "@/lib/api/server";
import "./globals.css";

const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Store data and API location are read per request, so one build serves local and live.
export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { settings } = await loadStore();
  const name = settings.storeName;
  return {
    metadataBase: new URL("https://muktomart.com"),
    title: {
      default: settings.metaTitle || name,
      template: `%s | ${name}`,
    },
    description: settings.metaDescription || undefined,
    icons: settings.favicon ? { icon: settings.favicon } : undefined,
  };
}

export default async function RootLayout({ children }) {
  const store = await loadStore();
  return (
    <html
      lang="en"
      className={`${anekBangla.variable} ${hindSiliguri.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col bg-[var(--surface)] text-stone-900 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:pb-0"
        suppressHydrationWarning
      >
        <Providers store={store}>
          <SiteHeader />
          <main className="flex flex-1 flex-col">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
