"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Gamepad2, Search, ShieldCheck, Zap } from "lucide-react";

const banners = [
  {
    src: "/images/banners/7A_Store_banner_text_kecil_2048x364%20(1).png",
    alt: "Banner utama 7 April Store dan Store Falintino",
    href: "/topup/free-fire",
  },
  {
    src: "/images/banners/banner-2-qris-otomatis.jpg",
    alt: "Informasi pembayaran QRIS otomatis",
    href: "/topup",
  },
  {
    src: "/images/banners/banner-3-produk-layanan.jpg",
    alt: "Informasi produk dan layanan 7 April Store",
    href: "/topup",
  },
];

const games = [
  {
    name: "Free Fire",
    publisher: "Garena",
    href: "/topup/free-fire",
    image: "/images/games/freefire.jpg",
    category: "Mobile Game",
    tag: "TERPOPULER",
    tone: "from-red-950 via-slate-950 to-orange-950",
    initials: "FF",
  },
  {
    name: "Mobile Legends",
    publisher: "Moonton",
    href: "/topup/mobile-legends",
    image: "",
    category: "Mobile Game",
    tag: "KATALOG",
    tone: "from-blue-950 via-indigo-950 to-violet-950",
    initials: "ML",
  },
  {
    name: "Roblox",
    publisher: "Roblox Corporation",
    href: "/topup/roblox",
    image: "",
    category: "Mobile Game",
    tag: "KATALOG",
    tone: "from-slate-800 via-slate-950 to-black",
    initials: "R",
  },
];

const tabs = ["Populer", "Mobile Game"];

export default function HomepageShowcase() {
  const [activeBanner, setActiveBanner] = useState(0);
  const [activeTab, setActiveTab] = useState("Populer");
  const [search, setSearch] = useState("");

  const visibleGames = useMemo(() => {
    const query = search.trim().toLowerCase();
    return games.filter((game) => {
      const matchesTab = activeTab === "Populer" || game.category === activeTab;
      const matchesSearch =
        !query ||
        game.name.toLowerCase().includes(query) ||
        game.publisher.toLowerCase().includes(query);
      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#c9080d] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-48 h-[520px] w-[520px] rounded-full bg-red-400/35 blur-[130px]" />
        <div className="absolute -right-48 top-[620px] h-[560px] w-[560px] rounded-full bg-orange-500/20 blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,70,55,0.45),transparent_58%)]" />
      </div>

      <section className="relative mx-auto max-w-[1440px] px-4 pb-8 pt-5 sm:px-7 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center gap-3 sm:gap-5">
          <label className="flex h-11 min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-white/70 bg-black/25 px-3 backdrop-blur-md sm:max-w-[340px]">
            <Search size={17} className="shrink-0 text-white/80" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama game..."
              aria-label="Cari nama game"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/65"
            />
          </label>
          <Link href="/topup" className="text-sm font-bold text-white transition hover:text-yellow-200">
            Discover
          </Link>
          <Link href="/topup" className="text-sm font-semibold text-white/90 transition hover:text-white">
            Semua Game
          </Link>
        </div>

        <div className="relative aspect-[2.7/1] min-h-[150px] w-full overflow-hidden rounded-xl border border-black/20 bg-[#210d0d] shadow-[0_22px_60px_rgba(70,0,0,0.35)] sm:aspect-[5.7/1] sm:min-h-0">
          {banners.map((banner, index) => (
            <Link
              href={banner.href}
              key={banner.src}
              aria-label={banner.alt}
              aria-hidden={activeBanner !== index}
              tabIndex={activeBanner === index ? 0 : -1}
              className={`absolute inset-0 transition-opacity duration-500 ${activeBanner === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 640px) 100vw, 1280px"
                className="object-cover"
              />
            </Link>
          ))}
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {banners.map((banner, index) => (
              <button
                key={banner.src}
                type="button"
                aria-label={`Tampilkan banner ${index + 1}`}
                aria-pressed={activeBanner === index}
                onClick={() => setActiveBanner(index)}
                className={`h-2 rounded-full transition-all ${activeBanner === index ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </div>

        <section className="mt-8 sm:mt-10">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/75">Store Falintino</p>
              <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Temukan Produk Favorit</h1>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategori game">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`border-b-2 px-3 py-2 text-sm font-bold transition ${activeTab === tab ? "border-white text-white" : "border-transparent text-white/65 hover:text-white"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {visibleGames.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
              {visibleGames.map((game) => (
                <Link
                  key={game.name}
                  href={game.href}
                  className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/15 bg-[#190d12] shadow-[0_12px_30px_rgba(45,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-white/45 hover:shadow-[0_18px_38px_rgba(45,0,0,0.35)]"
                >
                  <div className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${game.tone}`}>
                    {game.image ? (
                      <Image
                        src={game.image}
                        alt={game.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 240px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-5xl font-black tracking-tighter text-white/80 drop-shadow-lg sm:text-6xl">{game.initials}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/15" />
                    <span className="absolute left-2 top-2 rounded-md border border-white/20 bg-black/45 px-2 py-1 text-[9px] font-black tracking-wider text-white backdrop-blur-sm">
                      {game.tag}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                      <h2 className="text-sm font-black leading-tight text-white sm:text-base">{game.name}</h2>
                      <p className="mt-1 text-[10px] font-medium text-white/75 sm:text-xs">{game.publisher}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-[#210e12] px-3 py-3 text-[11px] font-bold text-white/85 sm:px-4">
                    <span>Lihat produk</span>
                    <ArrowUpRight size={15} className="text-orange-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/15 bg-black/15 px-5 py-10 text-center text-sm text-white/75">
              Game tidak ditemukan. Coba kata kunci lain.
            </div>
          )}
        </section>

        <section className="mt-10 grid gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#2b0c12]/75 p-4 backdrop-blur-sm">
            <Zap className="shrink-0 text-yellow-300" size={22} />
            <div>
              <h3 className="text-sm font-bold">Proses Praktis</h3>
              <p className="mt-1 text-xs leading-5 text-white/70">Pemesanan online dengan alur yang mudah dipahami.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#2b0c12]/75 p-4 backdrop-blur-sm">
            <ShieldCheck className="shrink-0 text-emerald-300" size={22} />
            <div>
              <h3 className="text-sm font-bold">Informasi Transparan</h3>
              <p className="mt-1 text-xs leading-5 text-white/70">Periksa detail produk dan harga sebelum memesan.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#2b0c12]/75 p-4 backdrop-blur-sm">
            <Gamepad2 className="shrink-0 text-cyan-200" size={22} />
            <div>
              <h3 className="text-sm font-bold">Bantuan Pelanggan</h3>
              <p className="mt-1 text-xs leading-5 text-white/70">Hubungi tim bantuan jika membutuhkan informasi.</p>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#210e12]/80 p-4 sm:p-5">
          <div>
            <p className="text-sm font-black">Butuh bantuan dengan pesanan?</p>
            <p className="mt-1 text-xs text-white/70">Tim bantuan Store Falintino siap membantu.</p>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-black text-red-800 transition hover:bg-orange-100">
            Hubungi Kami <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
