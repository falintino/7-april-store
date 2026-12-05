import type { Metadata } from "next";
import { ExternalLink, Newspaper } from "lucide-react";

import HomepageShowcase from "@/components/home/HomepageShowcase";
import SiteFooter from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Top Up Game Murah & Cepat | 7 April Store × Store Falintino",
  description:
    "Top up Free Fire dan produk digital di 7 April Store × Store Falintino. Pilih game, periksa informasi produk, dan pantau status pesanan secara online.",
  alternates: { canonical: "https://store.falintino.com/" },
  openGraph: {
    title: "Top Up Game Murah & Cepat | 7 April Store × Store Falintino",
    description:
      "Temukan produk game dan layanan digital di 7 April Store × Store Falintino.",
    url: "https://store.falintino.com/",
  },
};

const ownerPress = [
  {
    outlet: "SINDOnews",
    title: "Rahasia Mudah Booyah di Free Fire, Ini 10 Tips dari Falintino FF",
    href: "https://lifestyle.sindonews.com/read/1723313/166/rahasia-mudah-booyah-di-free-fire-ini-10-tips-dari-kreator-konten-falintino-ff-1782814011",
    date: "30 Juni 2026",
  },
  {
    outlet: "Warta Kota",
    title:
      "Kreator Gaming Falintino Ungkap 7 Cara Meningkatkan Skill yang Wajib Dicoba Pemula",
    href: "https://wartakota.tribunnews.com/news/894167/kreator-gaming-falintino-ungkap-7-cara-meningkatkan-skill-yang-wajib-dicoba-pemula",
    date: "1 Juli 2026",
  },
  {
    outlet: "Republika",
    title: "Falintino FF Bongkar Rahasia Tingkatkan Skill Free Fire",
    href: "https://ameera.republika.co.id/berita/thsspn425/kreator-gaming-falintino-ff-bongkar-rahasia-tingkatkan-skill-free-fire",
    date: "7 Juli 2026",
  },
  {
    outlet: "Liputan6",
    title: "Bangganya Falintino Raih Silver Play Button dari YouTube",
    href: "https://www.liputan6.com/showbiz/read/7893513/bangganya-falintino-raih-silver-play-button-dari-youtube-tepis-stigma-main-game-tak-bermanfaat",
    date: "18 Juni 2026",
  },
];

export default function Home() {
  return (
    <main className="bg-[#17090d]">
      <HomepageShowcase />

      <section className="border-t border-white/10 bg-[#17090d] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-300/20 bg-red-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-red-200">
              <Newspaper size={16} />
              Tentang Pengelola 7 April Store
            </div>

            <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">
              Profil Pengelola di Media
            </h2>

            <p className="mt-4 leading-7 text-slate-300/70">
              7 April Store dikelola oleh Falintino, kreator gaming Free Fire
              asal Kabupaten Sambas. Berikut beberapa publikasi media yang
              membahas profil dan pengalaman Falintino.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {ownerPress.map((article) => (
              <a
                key={article.href}
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#2b1118]/70 p-5 transition hover:border-red-300/35 hover:bg-[#35131a]"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-300">
                    {article.outlet}
                  </p>
                  <h3 className="mt-3 font-bold leading-6 text-white">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-xs text-slate-400">
                    {article.date} · Publikasi tentang Falintino
                  </p>
                </div>
                <ExternalLink
                  size={19}
                  className="mt-1 shrink-0 text-slate-400 transition group-hover:text-red-300"
                />
              </a>
            ))}
          </div>

          <p className="mt-6 text-xs leading-5 text-slate-500">
            Pencantuman artikel tidak menunjukkan adanya kerja sama, afiliasi,
            atau dukungan komersial dari media tersebut terhadap 7 April Store.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
