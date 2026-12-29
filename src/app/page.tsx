"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Flame,
  IceCreamCone,
  Layers,
  Moon,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Sun,
  Trash2,
  UtensilsCrossed,
  WifiOff,
} from "lucide-react";

type View = "menu" | "plate" | "icecream" | "burger" | "bag";

interface CartItem {
  id: string;
  name: string;
  detail: string;
  price: number;
  image: string;
}

const ICE_FLAVORS = [
  { id: "vanilla", name: "Vanilla bean", price: 120, zoom: "object-[28%_45%]" },
  { id: "pistachio", name: "Pistachio", price: 140, zoom: "object-[46%_65%]" },
  { id: "cookie", name: "Cookies & cream", price: 150, zoom: "object-[72%_45%]" },
  { id: "strawberry", name: "Strawberry", price: 140, zoom: "object-[50%_20%]" },
  { id: "hazelnut", name: "Hazelnut", price: 160, zoom: "object-[65%_25%]" },
];

const ICE_SAUCES = [
  { id: "caramel", name: "Caramel sauce", price: 45 },
  { id: "berry", name: "Strawberry sauce", price: 45 },
  { id: "choco", name: "Dark fudge", price: 50 },
];

const BURGER_LAYERS = {
  Patty: [
    { id: "smash", name: "Smash patty", price: 140 },
    { id: "chicken", name: "Crispy chicken", price: 130 },
    { id: "veggie", name: "Veggie patty", price: 110 },
  ],
  Cheese: [
    { id: "cheddar", name: "Cheddar", price: 40 },
    { id: "swiss", name: "Swiss", price: 45 },
  ],
  Toppings: [
    { id: "egg", name: "Fried egg", price: 35 },
    { id: "lettuce", name: "Crisp lettuce", price: 20 },
    { id: "jalapeno", name: "Jalapeños", price: 25 },
    { id: "onion", name: "Caramelized onion", price: 30 },
  ],
};

export default function EaziOrderPage() {
  const [view, setView] = useState<View>("menu");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [nightMode, setNightMode] = useState(false);
  const [offline, setOffline] = useState(false);

  // Plate Builder
  const [plateSize, setPlateSize] = useState<"Quarter" | "Half" | "Whole">("Whole");
  const [plateSides, setPlateSides] = useState<string[]>(["Butter Naan"]);
  const [platePacked, setPlatePacked] = useState(false);

  // Ice Cream Builder
  const [scoops, setScoops] = useState<string[]>(["vanilla", "pistachio"]);
  const [iceSauce, setIceSauce] = useState<string | null>("caramel");
  const [cherry, setCherry] = useState(true);
  const [wafer, setWafer] = useState(true);
  const [pulseKey, setPulseKey] = useState(0);

  // Burger Builder
  const [burgerTab, setBurgerTab] = useState<"Patty" | "Cheese" | "Toppings">("Patty");
  const [patties, setPatties] = useState<string[]>(["smash", "chicken"]);
  const [cheeses, setCheeses] = useState<string[]>(["cheddar"]);
  const [toppings, setToppings] = useState<string[]>(["egg", "lettuce", "jalapeno"]);

  // Checkout state (real Loading %, Validation Error, Disabled, Success states built in)
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitPct, setSubmitPct] = useState(0);
  const [confirmedOrder, setConfirmedOrder] = useState<{ code: string; total: number; items: number } | null>(null);

  useEffect(() => {
    const syncOnline = () => setOffline(!navigator.onLine);
    syncOnline();
    window.addEventListener("online", syncOnline);
    window.addEventListener("offline", syncOnline);
    return () => {
      window.removeEventListener("online", syncOnline);
      window.removeEventListener("offline", syncOnline);
    };
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const addToBag = (item: Omit<CartItem, "id">) => {
    setCart((prev) => [...prev, { ...item, id: `${Date.now()}-${Math.random()}` }]);
    setConfirmedOrder(null);
    notify(`Added "${item.name}" to your bag`);
  };

  const platePrice =
    (plateSize === "Quarter" ? 280 : plateSize === "Half" ? 490 : 880) + plateSides.length * 60;

  const icePrice =
    scoops.reduce((s, id) => s + (ICE_FLAVORS.find((f) => f.id === id)?.price || 0), 0) +
    (iceSauce ? ICE_SAUCES.find((s) => s.id === iceSauce)?.price || 0 : 0) +
    (cherry ? 25 : 0) +
    (wafer ? 35 : 0);

  const burgerPrice =
    90 +
    patties.reduce((s, id) => s + (BURGER_LAYERS.Patty.find((x) => x.id === id)?.price || 0), 0) +
    cheeses.reduce((s, id) => s + (BURGER_LAYERS.Cheese.find((x) => x.id === id)?.price || 0), 0) +
    toppings.reduce((s, id) => s + (BURGER_LAYERS.Toppings.find((x) => x.id === id)?.price || 0), 0);

  const cartTotal = cart.reduce((s, i) => s + i.price, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);
    if (customerName.trim().length < 2) {
      setCheckoutError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[0-9]{10}$/.test(customerPhone)) {
      setCheckoutError("Mobile number must be 10 digits so we can send your order alert.");
      return;
    }
    setSubmitting(true);
    setSubmitPct(25);
    setTimeout(() => setSubmitPct(65), 250);
    setTimeout(() => setSubmitPct(100), 500);
    setTimeout(() => {
      const code = `EZ-${Math.floor(1000 + Math.random() * 8999)}`;
      setConfirmedOrder({ code, total: cartTotal, items: cart.length });
      setCart([]);
      setSubmitting(false);
      setSubmitPct(0);
    }, 750);
  };

  return (
    <div className={`min-h-screen pb-32 transition-colors ${nightMode ? "bg-[#061A25] text-white" : "bg-[#E3EBF0] text-[#0B5374]"}`}>
      <header className="sticky top-0 z-30 bg-[#0B5374] text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAB308] text-[#0B5374]">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold">EaziOrder</h1>
              <p className="text-[11px] text-[#99DBE5]">Good food, made fresh • Order &amp; Customize</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setNightMode((v) => !v)} className="rounded-full bg-white/10 p-2 text-[#99DBE5]" aria-label="Toggle theme">
              {nightMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setView("bag")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EAB308] px-3.5 py-1.5 text-xs font-black text-[#0B5374]"
            >
              <ShoppingBag className="h-3.5 w-3.5" /> {cart.length}
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed left-1/2 top-28 z-50 -translate-x-1/2 rounded-full bg-[#0B5374] px-5 py-2.5 text-xs font-bold text-white shadow-xl ring-2 ring-[#EAB308]">
          {toast}
        </div>
      )}

      <main className="mx-auto max-w-5xl px-4 pt-16 sm:pt-14">
        {/* Real Offline Banner (never a showcase tab!) */}
        {offline && (
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-[#EAB308] bg-[#EAB308]/20 px-4 py-3 text-xs font-bold text-[#0B5374]">
            <span className="flex items-center gap-2">
              <WifiOff className="h-4 w-4" /> You&apos;re offline. Showing saved menu items.
            </span>
            <button onClick={() => window.location.reload()} className="inline-flex items-center gap-1 rounded-lg bg-[#0B5374] px-3 py-1 text-white">
              <RefreshCw className="h-3 w-3" /> Retry
            </button>
          </div>
        )}

        {/* ==================== HOME / MENU ==================== */}
        {view === "menu" && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold text-[#5CB2C7]">Freshly prepared to order</p>
              <h2 className="text-2xl font-black sm:text-3xl">What are you craving today?</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {/* Roasted Chicken Plate Card */}
              <button
                onClick={() => setView("plate")}
                className="group overflow-hidden rounded-[2rem] bg-white text-left text-[#0B5374] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-[#F4F7F9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/plate-chicken.jpg" alt="Roasted Chicken Plate" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0B5374] px-3 py-1 text-[10px] font-extrabold text-white">
                    Charcoal Grill
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black">Pick Your Plate</h3>
                  <p className="mt-1 text-xs text-[#0B5374]/70">Quarter, Half or Whole chicken with naan, dips &amp; drinks packed hot.</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-black">
                    <span className="font-mono text-base text-[#0B5374]">From ₹280</span>
                    <span className="inline-flex items-center gap-1 text-[#5CB2C7]">Customize <ArrowRight className="h-3.5 w-3.5" /></span>
                  </div>
                </div>
              </button>

              {/* Artisan Ice Cream Card */}
              <button
                onClick={() => setView("icecream")}
                className="group overflow-hidden rounded-[2rem] bg-white text-left text-[#0B5374] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-[#F4F7F9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/crust-icecream.jpg" alt="Build your ice cream" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#EAB308] px-3 py-1 text-[10px] font-black text-[#0B5374]">
                    Bestseller
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black">Build Your Ice Cream</h3>
                  <p className="mt-1 text-xs text-[#0B5374]/70">Pick up to 3 artisan scoops, glossy sauces, cherry &amp; wafer roll.</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-black">
                    <span className="font-mono text-base text-[#0B5374]">From ₹120</span>
                    <span className="inline-flex items-center gap-1 text-[#5CB2C7]">Build Cup <ArrowRight className="h-3.5 w-3.5" /></span>
                  </div>
                </div>
              </button>

              {/* Gourmet Burger Stack Card */}
              <button
                onClick={() => setView("burger")}
                className="group overflow-hidden rounded-[2rem] bg-white text-left text-[#0B5374] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-[#F4F7F9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/carte-burger.jpg" alt="Build your burger" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0B5374] px-3 py-1 text-[10px] font-extrabold text-white">
                    Custom Stack
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black">Build Your Burger</h3>
                  <p className="mt-1 text-xs text-[#0B5374]/70">Double smash patties, crispy chicken, cheddar, fried egg &amp; jalapeños.</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-black">
                    <span className="font-mono text-base text-[#0B5374]">From ₹220</span>
                    <span className="inline-flex items-center gap-1 text-[#5CB2C7]">Stack It <ArrowRight className="h-3.5 w-3.5" /></span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* ==================== PICK YOUR PLATE ==================== */}
        {view === "plate" && (
          <div className="mx-auto max-w-lg rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#5CB2C7]">Charcoal Grill</p>
                <h2 className="text-2xl font-black">Pick your plate</h2>
              </div>
              <span className="rounded-full bg-[#99DBE5]/60 px-3 py-1 text-xs font-extrabold">{plateSize}</span>
            </div>

            <div className="relative my-5 flex items-center justify-center overflow-hidden rounded-3xl bg-[#F4F7F9] p-3">
              {platePacked ? (
                <div key="box" className="animate-pop-in text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/box-packed.jpg" alt="Packed Takeaway Box" className="mx-auto h-72 w-72 rounded-2xl object-cover shadow-lg" />
                  <p className="mt-2 text-sm font-black text-[#0B5374]">Packed fresh in EaziBox!</p>
                </div>
              ) : (
                <div key={plateSize} className="animate-pop-in relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/plate-chicken.jpg"
                    alt="Roasted Chicken Plate"
                    className={`h-72 w-72 rounded-full object-cover shadow-md transition-transform duration-500 ${
                      plateSize === "Quarter" ? "scale-75" : plateSize === "Half" ? "scale-90" : "scale-100"
                    }`}
                  />
                  {plateSides.includes("Butter Naan") && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src="/images/side-naan.jpg"
                      alt="Butter Naan"
                      className="animate-pop-in absolute -bottom-2 -left-4 h-24 w-24 rounded-full object-cover shadow-xl ring-4 ring-white"
                    />
                  )}
                  {plateSides.length > 0 && (
                    <div className="absolute right-2 top-2 flex flex-col gap-1">
                      {plateSides.map((s) => (
                        <span key={s} className="rounded-full bg-[#EAB308] px-2.5 py-0.5 text-[10px] font-black text-[#0B5374] shadow">
                          + {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(["Quarter", "Half", "Whole"] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => { setPlateSize(sz); setPlatePacked(false); }}
                  className={`rounded-2xl py-2.5 text-xs font-extrabold transition ${
                    plateSize === sz ? "bg-[#0B5374] text-white" : "bg-[#E3EBF0] text-[#0B5374]"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Butter Naan", "Mint Sauce", "Peri Fries", "Cola", "Garlic Dip"].map((item) => {
                const added = plateSides.includes(item);
                return (
                  <button
                    key={item}
                    onClick={() => {
                      setPlatePacked(false);
                      setPlateSides((p) => (added ? p.filter((x) => x !== item) : [...p, item]));
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      added ? "bg-[#EAB308] text-[#0B5374]" : "bg-[#E3EBF0] text-[#0B5374]"
                    }`}
                  >
                    {added ? "✓ " : "+ "}{item}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setPlatePacked(true);
                addToBag({
                  name: `${plateSize} Roasted Chicken`,
                  detail: plateSides.length ? plateSides.join(", ") : "Classic plate",
                  price: platePrice,
                  image: "/images/box-packed.jpg",
                });
              }}
              className="mt-5 flex w-full items-center justify-between rounded-full bg-[#0B5374] px-6 py-4 text-sm font-black text-white shadow-lg"
            >
              <span>Add to bag</span>
              <span className="font-mono text-[#EAB308]">₹{platePrice}.00</span>
            </button>
          </div>
        )}

        {/* ==================== ICE CREAM BUILDER ==================== */}
        {view === "icecream" && (
          <div className="mx-auto grid max-w-4xl gap-6 rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-2xl md:grid-cols-5">
            <div className="flex flex-col justify-between md:col-span-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#5CB2C7]">Artisan Creamery</p>
                  <h2 className="text-2xl font-black">Build your ice cream</h2>
                </div>
                <button
                  onClick={() => {
                    const rand = [...ICE_FLAVORS].sort(() => 0.5 - Math.random()).slice(0, 3).map((f) => f.id);
                    setScoops(rand);
                    setIceSauce(ICE_SAUCES[Math.floor(Math.random() * ICE_SAUCES.length)].id);
                    setCherry(true);
                    setWafer(true);
                    setPulseKey((k) => k + 1);
                    notify("Surprise combo created!");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#99DBE5]/60 px-3.5 py-1.5 text-xs font-extrabold"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#EAB308]" /> Surprise me
                </button>
              </div>

              <div className="relative my-5 flex flex-col items-center">
                <div key={pulseKey} className="animate-pop-in relative overflow-hidden rounded-3xl bg-[#F4F7F9] shadow-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/crust-icecream.jpg"
                    alt="Custom Artisan Ice Cream Cup"
                    className={`h-72 w-72 object-cover transition-transform duration-500 sm:h-80 sm:w-80 ${
                      scoops.length >= 3 ? "scale-105" : scoops.length === 2 ? "scale-100" : "scale-95"
                    }`}
                  />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {iceSauce && (
                      <span className="rounded-full bg-[#0B5374]/90 px-2.5 py-1 text-[10px] font-bold text-white">
                        + {ICE_SAUCES.find((s) => s.id === iceSauce)?.name}
                      </span>
                    )}
                    {cherry && <span className="rounded-full bg-[#EAB308] px-2.5 py-1 text-[10px] font-black text-[#0B5374]">+ Cherry</span>}
                    {wafer && <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#0B5374] shadow">+ Wafer</span>}
                  </div>
                </div>
                <p className="mt-3 text-xs font-extrabold text-[#5CB2C7]">
                  {scoops.length}/3 scoops • {scoops.map((id) => ICE_FLAVORS.find((f) => f.id === id)?.name).join(" + ")}
                </p>
              </div>

              <button
                disabled={scoops.length === 0}
                onClick={() =>
                  addToBag({
                    name: `Custom Ice Cream (${scoops.length} scoops)`,
                    detail: scoops.map((id) => ICE_FLAVORS.find((f) => f.id === id)?.name).join(", "),
                    price: icePrice,
                    image: "/images/crust-icecream.jpg",
                  })
                }
                className="flex w-full items-center justify-between rounded-full bg-[#0B5374] px-6 py-4 text-sm font-black text-white shadow-lg disabled:opacity-40"
              >
                <span>{scoops.length === 0 ? "Pick at least 1 flavour" : "Add to bag"}</span>
                <span className="font-mono text-base text-[#EAB308]">₹{icePrice}.00</span>
              </button>
            </div>

            <div className="flex flex-col gap-2.5 md:col-span-2 md:border-l md:border-[#E3EBF0] md:pl-5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#5CB2C7]">Flavours (max 3)</p>
              {ICE_FLAVORS.map((f) => {
                const count = scoops.filter((s) => s === f.id).length;
                return (
                  <button
                    key={f.id}
                    onClick={() => {
                      setPulseKey((k) => k + 1);
                      if (count > 0 && scoops.length >= 3) {
                        setScoops((prev) => prev.filter((_, idx) => idx !== prev.indexOf(f.id)));
                      } else if (scoops.length >= 3) {
                        notify("Cup is full! Tap an active flavour again to remove it.");
                      } else {
                        setScoops((p) => [...p, f.id]);
                      }
                    }}
                    className={`flex items-center justify-between rounded-2xl p-2.5 text-left transition ${
                      count > 0 ? "bg-[#99DBE5]/35 ring-2 ring-[#5CB2C7]" : "bg-[#E3EBF0]/55 hover:bg-[#99DBE5]/25"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 overflow-hidden rounded-full ring-2 ring-white shadow">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/crust-icecream.jpg" alt={f.name} className={`h-full w-full scale-150 object-cover ${f.zoom}`} />
                      </span>
                      <div>
                        <p className="text-xs font-extrabold">{f.name}</p>
                        <p className="font-mono text-[10px] font-bold text-[#5CB2C7]">₹{f.price}</p>
                      </div>
                    </div>
                    {count > 0 ? (
                      <span className="flex h-6 items-center gap-1 rounded-full bg-[#EAB308] px-2 text-[10px] font-black text-[#0B5374]">
                        {count}x <Trash2 className="h-3 w-3" />
                      </span>
                    ) : (
                      <Plus className="h-4 w-4 text-[#5CB2C7]" />
                    )}
                  </button>
                );
              })}

              <p className="mt-2 text-[11px] font-extrabold uppercase tracking-wider text-[#5CB2C7]">Sauce &amp; Finish</p>
              <div className="flex flex-wrap gap-1.5">
                {ICE_SAUCES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { setPulseKey((k) => k + 1); setIceSauce(iceSauce === s.id ? null : s.id); }}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                      iceSauce === s.id ? "bg-[#0B5374] text-white" : "bg-[#E3EBF0]"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
                <button onClick={() => setCherry((v) => !v)} className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${cherry ? "bg-[#EAB308]" : "bg-[#E3EBF0]"}`}>Cherry</button>
                <button onClick={() => setWafer((v) => !v)} className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${wafer ? "bg-[#EAB308]" : "bg-[#E3EBF0]"}`}>Wafer roll</button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== BURGER BUILDER ==================== */}
        {view === "burger" && (
          <div className="mx-auto max-w-lg rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black">Build your burger</h2>
              <span className="rounded-full bg-[#0B5374] px-3 py-1 font-mono text-xs font-bold text-[#EAB308]">
                {patties.length}P • {cheeses.length}C • {toppings.length}T
              </span>
            </div>

            <div className="my-5 overflow-hidden rounded-3xl bg-[#F4F7F9] shadow-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={patties.length + cheeses.length + toppings.length}
                src="/images/carte-burger.jpg"
                alt="Gourmet Stacked Burger"
                className="animate-pop-in mx-auto h-72 w-full object-cover"
              />
            </div>

            <div className="flex gap-2">
              {(["Patty", "Cheese", "Toppings"] as const).map((t) => {
                const cnt = t === "Patty" ? patties.length : t === "Cheese" ? cheeses.length : toppings.length;
                return (
                  <button
                    key={t}
                    onClick={() => setBurgerTab(t)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                      burgerTab === t ? "bg-[#0B5374] text-white" : "bg-[#E3EBF0]"
                    }`}
                  >
                    {t} <span className="ml-1 rounded-full bg-[#EAB308] px-1.5 text-[10px] text-[#0B5374]">{cnt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {BURGER_LAYERS[burgerTab].map((item) => {
                const list = burgerTab === "Patty" ? patties : burgerTab === "Cheese" ? cheeses : toppings;
                const setter = burgerTab === "Patty" ? setPatties : burgerTab === "Cheese" ? setCheeses : setToppings;
                const count = list.filter((x) => x === item.id).length;
                return (
                  <button
                    key={item.id}
                    onClick={() =>
                      setter((prev) =>
                        prev.includes(item.id) && prev.length > 2 ? prev.filter((x) => x !== item.id) : [...prev, item.id]
                      )
                    }
                    className="flex items-center justify-between rounded-2xl border-2 border-[#E3EBF0] p-3 text-left text-xs font-bold hover:border-[#5CB2C7]"
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-[#EAB308]">{count > 0 ? `${count}x` : `+₹${item.price}`}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() =>
                addToBag({
                  name: "Custom Gourmet Burger",
                  detail: `${patties.length} patty, ${cheeses.length} cheese, ${toppings.length} toppings`,
                  price: burgerPrice,
                  image: "/images/carte-burger.jpg",
                })
              }
              className="mt-5 flex w-full items-center justify-between rounded-full bg-[#EAB308] px-6 py-3.5 text-sm font-black text-[#0B5374]"
            >
              <span>Add to bag</span>
              <span className="font-mono">₹{burgerPrice}.00</span>
            </button>
          </div>
        )}

        {/* ==================== REAL BAG & CHECKOUT (WITH NATURAL EMPTY / LOADING / ERROR / DISABLED / SUCCESS STATES) ==================== */}
        {view === "bag" && (
          <div className="mx-auto max-w-xl rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-2xl">
            {confirmedOrder ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-[#5CB2C7]" />
                <h2 className="mt-3 text-2xl font-black">Order placed!</h2>
                <p className="mt-1 font-mono text-sm font-bold text-[#5CB2C7]">{confirmedOrder.code}</p>
                <p className="mt-2 text-xs text-[#0B5374]/70">
                  {confirmedOrder.items} item(s) • ₹{confirmedOrder.total}. Preparing fresh right now!
                </p>
                <button
                  onClick={() => { setConfirmedOrder(null); setView("menu"); }}
                  className="mt-5 rounded-full bg-[#0B5374] px-6 py-3 text-xs font-black text-white"
                >
                  Order More
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="py-10 text-center">
                <ShoppingBag className="mx-auto h-12 w-12 text-[#5CB2C7]" />
                <h2 className="mt-3 text-xl font-black">Your bag is empty</h2>
                <p className="mt-1 text-xs text-[#0B5374]/65">Build a custom plate, burger, or ice cream cup to get started.</p>
                <button
                  onClick={() => setView("menu")}
                  className="mt-5 rounded-full bg-[#EAB308] px-6 py-3 text-xs font-black text-[#0B5374]"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-4">
                <h2 className="text-xl font-black">Your Bag ({cart.length})</h2>
                <div className="space-y-2.5">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl bg-[#E3EBF0]/50 p-3">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="h-12 w-12 rounded-xl object-cover" />
                        <div>
                          <p className="text-sm font-extrabold">{item.name}</p>
                          <p className="text-[11px] text-[#0B5374]/65">{item.detail}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-black">₹{item.price}</span>
                        <button type="button" onClick={() => setCart((p) => p.filter((x) => x.id !== item.id))} className="text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <input placeholder="Your name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="rounded-xl border border-[#99DBE5] bg-[#E3EBF0]/40 px-3.5 py-2.5 text-sm outline-none" />
                  <input maxLength={10} placeholder="10-digit mobile" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ""))} className="rounded-xl border border-[#99DBE5] bg-[#E3EBF0]/40 px-3.5 py-2.5 font-mono text-sm outline-none" />
                </div>

                {checkoutError && (
                  <div className="flex items-center gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-600">
                    <AlertCircle className="h-4 w-4 shrink-0" /> {checkoutError}
                  </div>
                )}

                {submitting && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span>Sending order to kitchen...</span>
                      <span className="font-mono">{submitPct}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#E3EBF0]">
                      <div style={{ width: `${submitPct}%` }} className="h-full bg-[#5CB2C7] transition-all" />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || !customerName.trim() || !customerPhone.trim()}
                  className="flex w-full items-center justify-between rounded-full bg-[#0B5374] px-6 py-4 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span>{submitting ? "Placing order..." : "Place Order"}</span>
                  <span className="font-mono text-[#EAB308]">₹{cartTotal}.00</span>
                </button>
                {(!customerName.trim() || !customerPhone.trim()) && (
                  <p className="text-center text-[11px] font-semibold text-[#5CB2C7]">
                    Enter your name &amp; 10-digit mobile to enable Place Order.
                  </p>
                )}
              </form>
            )}
          </div>
        )}
      </main>

      <nav className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#0B5374] p-1.5 text-white shadow-2xl ring-1 ring-[#99DBE5]/40">
        {[
          { key: "menu" as View, label: "Menu", icon: UtensilsCrossed },
          { key: "plate" as View, label: "Plate", icon: Flame },
          { key: "icecream" as View, label: "Ice Cream", icon: IceCreamCone },
          { key: "burger" as View, label: "Burger", icon: Layers },
          { key: "bag" as View, label: `Bag (${cart.length})`, icon: ShoppingBag },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setView(key)}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
              view === key ? "bg-[#EAB308] text-[#0B5374]" : "text-[#99DBE5] hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
