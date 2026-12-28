"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Box,
  Check,
  CheckCircle2,
  Flame,
  IceCreamCone,
  Layers,
  Moon,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Trash2,
  WifiOff,
  X,
} from "lucide-react";

type Mode = "plate" | "icecream" | "burger" | "bundle" | "uistates";

const ICE_FLAVORS = [
  { id: "vanilla", name: "Vanilla bean", price: 120, color: "#F7E9C8" },
  { id: "pistachio", name: "Pistachio", price: 140, color: "#9CC67E" },
  { id: "cookie", name: "Cookies & cream", price: 150, color: "#C8C1B6" },
  { id: "strawberry", name: "Strawberry", price: 140, color: "#E58A9A" },
  { id: "hazelnut", name: "Hazelnut", price: 160, color: "#A97C50" },
];

const ICE_SAUCES = [
  { id: "caramel", name: "Caramel sauce", price: 45, color: "#C97A2B" },
  { id: "berry", name: "Strawberry sauce", price: 45, color: "#B81D3A" },
  { id: "choco", name: "Dark fudge", price: 50, color: "#4A2C1D" },
];

const BURGER_LAYERS = {
  Patty: [
    { id: "smash", name: "Smash patty", price: 140, color: "#5C3A21" },
    { id: "chicken", name: "Crispy chicken", price: 130, color: "#D98A36" },
    { id: "veggie", name: "Veggie patty", price: 110, color: "#6F8A47" },
  ],
  Cheese: [
    { id: "cheddar", name: "Cheddar", price: 40, color: "#F5B82E" },
    { id: "swiss", name: "Swiss", price: 45, color: "#EFE6C8" },
  ],
  Toppings: [
    { id: "egg", name: "Fried egg", price: 35, color: "#FFFFFF" },
    { id: "lettuce", name: "Crisp lettuce", price: 20, color: "#68B94A" },
    { id: "jalapeno", name: "Jalapeños", price: 25, color: "#3A7D44" },
    { id: "onion", name: "Caramelized onion", price: 30, color: "#9C5B2B" },
  ],
};

const SHIRT_COLORS = [
  { id: "black", name: "Black", hex: "#1F2937" },
  { id: "teal", name: "Deep Teal", hex: "#0B5374" },
  { id: "sand", name: "Sand", hex: "#D2B48C" },
  { id: "aqua", name: "Aqua", hex: "#5CB2C7" },
  { id: "gold", name: "Marigold", hex: "#EAB308" },
];

export default function EaziOrderPage() {
  const [mode, setMode] = useState<Mode>("plate");
  const [bagCount, setBagCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  // 1. Good Food / Pick Your Plate
  const [plateSize, setPlateSize] = useState<"Quarter" | "Half" | "Whole">("Whole");
  const [plateSides, setPlateSides] = useState<string[]>([]);
  const [platePacked, setPlatePacked] = useState(false);

  // 2. Crust Ice Cream Builder
  const [scoops, setScoops] = useState<string[]>(["vanilla"]);
  const [iceSauce, setIceSauce] = useState<string | null>(null);
  const [cherry, setCherry] = useState(true);
  const [wafer, setWafer] = useState(false);

  // 3. Carte Burger Builder
  const [burgerTab, setBurgerTab] = useState<"Patty" | "Cheese" | "Toppings">("Patty");
  const [patties, setPatties] = useState<string[]>(["chicken"]);
  const [cheeses, setCheeses] = useState<string[]>(["cheddar"]);
  const [toppings, setToppings] = useState<string[]>(["lettuce"]);
  const [burgerAdded, setBurgerAdded] = useState(false);

  // 4. CASCON 3-Pack Bundle
  const [packSize, setPackSize] = useState<1 | 3>(3);
  const [slots, setSlots] = useState<string[]>(["black", "teal", "sand"]);
  const [activeSlot, setActiveSlot] = useState<number>(0);

  // 5. Tiny Taps + 7 UI States
  const [nightMode, setNightMode] = useState(false);
  const [rating, setRating] = useState(4);
  const [holdDone, setHoldDone] = useState(false);
  const [loadingPct, setLoadingPct] = useState(64);
  const [uiDemo, setUiDemo] = useState<"empty" | "loading" | "error" | "success" | "disabled" | "offline" | "skeleton">("loading");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const platePrice =
    (plateSize === "Quarter" ? 280 : plateSize === "Half" ? 490 : 880) +
    plateSides.length * 60;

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

  const bundlePrice = packSize === 1 ? 699 : 1680; // ₹560 each vs ₹699

  return (
    <div className={`min-h-screen pb-28 transition-colors ${nightMode ? "bg-[#061A25] text-white" : "bg-[#E3EBF0] text-[#0B5374]"}`}>
      <header className="sticky top-0 z-30 bg-[#0B5374] text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAB308] text-[#0B5374]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold">EaziOrder — Interactive Studio</h1>
              <p className="text-[11px] text-[#99DBE5]">Exact Study-Video Builders • Good Food, Crust, Carte, CASCON &amp; 7 States</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setNightMode((v) => !v)} className="rounded-full bg-white/10 p-2 text-[#99DBE5]">
              {nightMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAB308] px-3 py-1.5 text-xs font-black text-[#0B5374]">
              <ShoppingBag className="h-3.5 w-3.5" /> {bagCount}
            </span>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-[#0B5374] px-5 py-2.5 text-xs font-bold text-white shadow-xl ring-2 ring-[#EAB308]">
          {toast}
        </div>
      )}

      <main className="mx-auto max-w-5xl px-4 pt-6">
        {/* ==================== 1. GOOD FOOD / PICK YOUR PLATE ==================== */}
        {mode === "plate" && (
          <div className="mx-auto max-w-md rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#5CB2C7]">Hi, Sarah • 24 Harbour St</p>
                <h2 className="text-xl font-black">Pick your plate</h2>
              </div>
              <span className="rounded-full bg-[#99DBE5]/50 px-3 py-1 text-xs font-extrabold">{plateSize}</span>
            </div>

            {/* White Ceramic Plate / Animated Takeaway Box */}
            <div className="relative my-6 flex h-56 items-center justify-center">
              {platePacked ? (
                <div className="animate-pop-in flex h-44 w-56 flex-col items-center justify-center rounded-2xl border-4 border-[#0B5374] bg-[#EAB308] text-[#0B5374] shadow-2xl">
                  <Box className="h-12 w-12" />
                  <p className="mt-2 text-lg font-black">EaziBox Packed!</p>
                  <p className="text-xs font-bold">{plateSize} + {plateSides.length} side(s)</p>
                </div>
              ) : (
                <div className="relative flex h-52 w-52 items-center justify-center rounded-full border-8 border-[#E3EBF0] bg-white shadow-inner">
                  <div
                    className={`flex flex-col items-center justify-center rounded-full bg-[#0B5374] text-white shadow-lg transition-all ${
                      plateSize === "Quarter" ? "h-20 w-20" : plateSize === "Half" ? "h-28 w-28" : "h-36 w-36"
                    }`}
                  >
                    <Flame className="h-6 w-6 text-[#EAB308]" />
                    <span className="mt-1 text-xs font-black">{plateSize}</span>
                  </div>
                  {plateSides.map((s, i) => (
                    <span
                      key={s}
                      style={{
                        top: i === 0 ? "8%" : i === 1 ? "72%" : "18%",
                        left: i === 0 ? "10%" : i === 1 ? "64%" : "70%",
                      }}
                      className="animate-pop-in absolute rounded-full bg-[#EAB308] px-2.5 py-1 text-[10px] font-black text-[#0B5374] shadow-md"
                    >
                      {s}
                    </span>
                  ))}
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

            <p className="mt-4 text-xs font-bold text-[#5CB2C7]">Tap sides &amp; sauces to place on plate:</p>
            <div className="mt-2 flex flex-wrap gap-2">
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
                setBagCount((c) => c + 1);
                notify(`Added to your bag! ${plateSize} Grill + ${plateSides.length} extras`);
              }}
              className="mt-6 flex w-full items-center justify-between rounded-full bg-[#0B5374] px-6 py-4 text-sm font-black text-white shadow-lg"
            >
              <span>Add to cart</span>
              <span className="font-mono text-[#EAB308]">₹{platePrice}.00</span>
            </button>
          </div>
        )}

        {/* ==================== 2. CRUST ICE CREAM BUILDER ==================== */}
        {mode === "icecream" && (
          <div className="mx-auto grid max-w-2xl gap-5 rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-xl sm:grid-cols-5">
            <div className="sm:col-span-3 flex flex-col items-center justify-between">
              <div className="flex w-full items-center justify-between">
                <h2 className="text-xl font-black">Build your ice cream</h2>
                <button
                  onClick={() => {
                    const rand = [...ICE_FLAVORS].sort(() => 0.5 - Math.random()).slice(0, 3).map((f) => f.id);
                    setScoops(rand);
                    setIceSauce(ICE_SAUCES[Math.floor(Math.random() * ICE_SAUCES.length)].id);
                    setCherry(true);
                    setWafer(true);
                    notify("Surprise combo created!");
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-[#99DBE5]/60 px-3 py-1 text-xs font-extrabold"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#EAB308]" /> Surprise me
                </button>
              </div>

              {/* Visual Layered Cup */}
              <div className="relative my-8 flex flex-col items-center">
                {cherry && (
                  <div className="animate-pop-in z-30 -mb-2 h-6 w-6 rounded-full bg-red-600 shadow-md ring-2 ring-white" />
                )}
                {wafer && (
                  <div className="animate-pop-in absolute -top-2 right-1 z-20 h-20 w-5 rotate-12 rounded-sm bg-[#D89A4E] ring-2 ring-[#A46722]" />
                )}
                <div className="z-10 -mb-3 flex flex-wrap justify-center gap-1">
                  {scoops.map((id, idx) => {
                    const f = ICE_FLAVORS.find((x) => x.id === id);
                    return (
                      <div
                        key={`${id}-${idx}`}
                        style={{ backgroundColor: f?.color }}
                        className="animate-pop-in flex h-16 w-16 items-center justify-center rounded-full shadow-md ring-2 ring-white"
                      >
                        {iceSauce && idx === 0 && (
                          <div
                            style={{ backgroundColor: ICE_SAUCES.find((s) => s.id === iceSauce)?.color }}
                            className="h-4 w-12 -mt-6 rounded-full opacity-90"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="flex h-20 w-40 items-center justify-center rounded-b-3xl rounded-t-md bg-[#E3EBF0] shadow-inner border-t-4 border-[#99DBE5]">
                  <span className="text-lg font-black tracking-widest text-[#0B5374]">CRUST</span>
                </div>
                <p className="mt-2 text-xs font-bold text-[#5CB2C7]">{scoops.length}/3 scoops selected</p>
              </div>

              <button
                onClick={() => {
                  setBagCount((c) => c + 1);
                  notify(`Ice cream cup added (₹${icePrice})!`);
                }}
                className="flex w-full items-center justify-between rounded-full bg-[#0B5374] px-6 py-3.5 text-sm font-black text-white"
              >
                <span>Add to order</span>
                <span className="font-mono text-[#EAB308]">₹{icePrice}.00</span>
              </button>
            </div>

            {/* Right-hand Vertical Circular Flavor Picker */}
            <div className="sm:col-span-2 flex flex-col gap-2.5 border-l border-[#E3EBF0] pl-4">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#5CB2C7]">Flavours (max 3)</p>
              {ICE_FLAVORS.map((f) => {
                const count = scoops.filter((s) => s === f.id).length;
                return (
                  <button
                    key={f.id}
                    onClick={() => {
                      if (count > 0 && scoops.length >= 3) {
                        setScoops((prev) => {
                          const i = prev.indexOf(f.id);
                          return prev.filter((_, idx) => idx !== i);
                        });
                      } else if (scoops.length >= 3) {
                        notify("Full! Tap an active flavour again to take it off.");
                      } else {
                        setScoops((p) => [...p, f.id]);
                      }
                    }}
                    className="flex items-center justify-between rounded-2xl bg-[#E3EBF0]/50 p-2 text-left transition hover:bg-[#99DBE5]/30"
                  >
                    <div className="flex items-center gap-2.5">
                      <span style={{ backgroundColor: f.color }} className="h-9 w-9 rounded-full ring-2 ring-[#0B5374]/20" />
                      <div>
                        <p className="text-xs font-extrabold">{f.name}</p>
                        <p className="font-mono text-[10px] text-[#5CB2C7]">₹{f.price}</p>
                      </div>
                    </div>
                    {count > 0 ? (
                      <span className="flex h-6 items-center gap-1 rounded-full bg-[#EAB308] px-2 text-[10px] font-black">
                        {count}x <Trash2 className="h-3 w-3" />
                      </span>
                    ) : (
                      <Plus className="h-4 w-4 text-[#5CB2C7]" />
                    )}
                  </button>
                );
              })}

              <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wider text-[#5CB2C7]">Sauce &amp; Finish</p>
              <div className="flex flex-wrap gap-1.5">
                {ICE_SAUCES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setIceSauce(iceSauce === s.id ? null : s.id)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      iceSauce === s.id ? "bg-[#0B5374] text-white" : "bg-[#E3EBF0]"
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
                <button onClick={() => setCherry((v) => !v)} className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${cherry ? "bg-[#EAB308]" : "bg-[#E3EBF0]"}`}>Cherry</button>
                <button onClick={() => setWafer((v) => !v)} className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${wafer ? "bg-[#EAB308]" : "bg-[#E3EBF0]"}`}>Wafer roll</button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. CARTE BURGER STACK BUILDER ==================== */}
        {mode === "burger" && (
          <div className="mx-auto max-w-md rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-xl">
            <h2 className="text-xl font-black">Build your burger</h2>

            {/* Dark Slate Plate + Stacked Burger Layers */}
            <div className="my-5 flex flex-col items-center justify-end rounded-3xl bg-[#0B5374] px-6 py-8">
              <div className="flex w-44 flex-col items-center gap-1">
                <div className="h-9 w-40 rounded-t-full bg-[#D99B52] shadow-md" />
                {toppings.map((id, idx) => (
                  <div
                    key={`${id}-${idx}`}
                    style={{ backgroundColor: BURGER_LAYERS.Toppings.find((x) => x.id === id)?.color }}
                    className="animate-pop-in h-3 w-44 rounded-full shadow"
                  />
                ))}
                {cheeses.map((id, idx) => (
                  <div
                    key={`${id}-${idx}`}
                    style={{ backgroundColor: BURGER_LAYERS.Cheese.find((x) => x.id === id)?.color }}
                    className="animate-pop-in h-2.5 w-44 rounded-sm"
                  />
                ))}
                {patties.map((id, idx) => (
                  <div
                    key={`${id}-${idx}`}
                    style={{ backgroundColor: BURGER_LAYERS.Patty.find((x) => x.id === id)?.color }}
                    className="animate-pop-in h-5 w-40 rounded-xl shadow"
                  />
                ))}
                <div className="h-6 w-40 rounded-b-xl bg-[#D99B52]" />
              </div>
              <div className="mt-2 h-3 w-52 rounded-full bg-white/15" />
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

            <div className="mt-5 flex gap-2">
              {burgerAdded && (
                <button
                  onClick={() => { setPatties(["smash"]); setCheeses(["cheddar"]); setToppings([]); setBurgerAdded(false); }}
                  className="rounded-full bg-[#E3EBF0] px-4 py-3 text-xs font-extrabold"
                >
                  Make another
                </button>
              )}
              <button
                onClick={() => { setBurgerAdded(true); setBagCount((c) => c + 1); notify(`Custom burger added (₹${burgerPrice})!`); }}
                className="flex flex-1 items-center justify-between rounded-full bg-[#EAB308] px-5 py-3 text-sm font-black text-[#0B5374]"
              >
                <span>{burgerAdded ? "Added ✓" : "Add to order"}</span>
                <span className="font-mono">₹{burgerPrice}</span>
              </button>
            </div>
          </div>
        )}

        {/* ==================== 4. CASCON 1-PACK VS 3-PACK BUNDLE ==================== */}
        {mode === "bundle" && (
          <div className="mx-auto max-w-2xl space-y-5">
            <div className="rounded-[2.2rem] bg-white p-6 text-[#0B5374] shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black">Heavyweight Tee — Bundle Builder</h2>
                  <p className="text-xs text-[#5CB2C7]">They want three. Sell three. (Zero extra product photos needed!)</p>
                </div>
                {packSize === 3 && (
                  <span className="rounded-full bg-[#EAB308] px-3 py-1 text-xs font-black text-[#0B5374]">Save ₹417</span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPackSize(1)}
                  className={`rounded-2xl border-2 p-4 text-left ${packSize === 1 ? "border-[#0B5374] bg-[#0B5374] text-white" : "border-[#E3EBF0]"}`}
                >
                  <p className="text-sm font-black">1-pack</p>
                  <p className="font-mono text-xl font-black">₹699</p>
                  <p className="text-[11px] opacity-70">per shirt</p>
                </button>
                <button
                  onClick={() => setPackSize(3)}
                  className={`rounded-2xl border-2 p-4 text-left ${packSize === 3 ? "border-[#EAB308] bg-[#0B5374] text-white" : "border-[#E3EBF0]"}`}
                >
                  <p className="text-sm font-black">3-pack • Most Popular</p>
                  <p className="font-mono text-xl font-black text-[#EAB308]">₹560 each</p>
                  <p className="text-[11px] text-[#99DBE5]">₹1,680 total • Free shipping</p>
                </button>
              </div>

              {/* Mix & Match Slots [1][2][3] */}
              <div className={`mt-5 grid gap-3 ${packSize === 3 ? "grid-cols-3" : "grid-cols-1"}`}>
                {Array.from({ length: packSize }).map((_, idx) => {
                  const col = SHIRT_COLORS.find((c) => c.id === slots[idx]) || SHIRT_COLORS[0];
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveSlot(idx)}
                      className={`flex flex-col items-center rounded-2xl border-2 p-4 transition ${
                        activeSlot === idx ? "border-[#EAB308] bg-[#99DBE5]/20" : "border-dashed border-[#99DBE5]"
                      }`}
                    >
                      <div style={{ backgroundColor: col.hex }} className="h-16 w-16 rounded-xl shadow-md" />
                      <span className="mt-2 text-xs font-extrabold">Slot {idx + 1}: {col.name}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs font-bold text-[#5CB2C7]">Tap a color for Slot {activeSlot + 1}:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SHIRT_COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      const next = [...slots];
                      next[activeSlot] = c.id;
                      setSlots(next);
                      if (packSize === 3 && activeSlot < 2) setActiveSlot(activeSlot + 1);
                    }}
                    className="flex items-center gap-2 rounded-full border border-[#99DBE5] bg-white px-3 py-1.5 text-xs font-bold"
                  >
                    <span style={{ backgroundColor: c.hex }} className="h-4 w-4 rounded-full" /> {c.name}
                  </button>
                ))}
              </div>

              <button
                onClick={() => { setBagCount((c) => c + packSize); notify(`Added ${packSize}-pack to bag (₹${bundlePrice})!`); }}
                className="mt-5 flex w-full items-center justify-between rounded-full bg-[#EAB308] px-6 py-3.5 text-sm font-black text-[#0B5374]"
              >
                <span>Add {packSize} to cart</span>
                <span className="font-mono">₹{bundlePrice}</span>
              </button>
            </div>

            {/* A/B Test Split Preview */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 text-[#0B5374] shadow-sm">
                <span className="rounded-full bg-[#E3EBF0] px-2.5 py-0.5 text-[10px] font-black">A • Old Page (50%)</span>
                <p className="mt-3 font-mono text-2xl font-black">₹699</p>
                <p className="text-xs text-[#0B5374]/65">Avg. Order Value • 2.4% Conversion</p>
              </div>
              <div className="rounded-3xl bg-[#0B5374] p-5 text-white shadow-sm">
                <span className="rounded-full bg-[#EAB308] px-2.5 py-0.5 text-[10px] font-black text-[#0B5374]">B • Bundle Page (50%)</span>
                <p className="mt-3 font-mono text-2xl font-black text-[#EAB308]">₹1,420</p>
                <p className="text-xs text-[#99DBE5]">Avg. Order Value • 4.1% Conversion (+103% AOV)</p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 5. 7 UI STATES + TINY TAPS ==================== */}
        {mode === "uistates" && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 text-[#0B5374] shadow-sm">
              <h2 className="text-lg font-black">7 Mandatory UI States (Interactive)</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["empty", "loading", "error", "success", "disabled", "offline", "skeleton"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setUiDemo(s)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold capitalize ${
                      uiDemo === s ? "bg-[#0B5374] text-white" : "bg-[#E3EBF0]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-[#E3EBF0]/60 p-8 text-center">
                {uiDemo === "empty" && (
                  <>
                    <Layers className="mx-auto h-9 w-9 text-[#5CB2C7]" />
                    <h3 className="mt-2 font-black">No tasks yet</h3>
                    <p className="text-xs text-[#0B5374]/65">Tell people what to do next.</p>
                    <button onClick={() => setUiDemo("success")} className="mt-3 rounded-xl bg-[#EAB308] px-4 py-2 text-xs font-black">+ Add first task</button>
                  </>
                )}
                {uiDemo === "loading" && (
                  <div className="mx-auto max-w-xs">
                    <p className="font-mono text-2xl font-black">{loadingPct}%</p>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
                      <div style={{ width: `${loadingPct}%` }} className="h-full bg-[#5CB2C7] transition-all" />
                    </div>
                    <button onClick={() => setLoadingPct((p) => (p >= 100 ? 18 : Math.min(100, p + 20)))} className="mt-3 text-xs font-bold text-[#0B5374] underline">Advance Progress</button>
                  </div>
                )}
                {uiDemo === "error" && (
                  <>
                    <AlertCircle className="mx-auto h-9 w-9 text-red-500" />
                    <h3 className="mt-2 font-black">Card number is 1 digit short</h3>
                    <p className="text-xs text-[#0B5374]/70">Say what went wrong — and how to fix it.</p>
                  </>
                )}
                {uiDemo === "success" && (
                  <>
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#5CB2C7]" />
                    <h3 className="mt-2 font-black">Order placed!</h3>
                    <p className="text-xs text-[#0B5374]/70">Confirm it worked so nobody taps twice.</p>
                  </>
                )}
                {uiDemo === "disabled" && (
                  <>
                    <button disabled className="cursor-not-allowed rounded-xl bg-[#E3EBF0] px-6 py-3 text-xs font-bold text-[#0B5374]/40 ring-1 ring-[#99DBE5]">Continue</button>
                    <p className="mt-2 text-xs font-semibold text-[#5CB2C7]">Enter your email to unlock this button.</p>
                  </>
                )}
                {uiDemo === "offline" && (
                  <>
                    <WifiOff className="mx-auto h-8 w-8 text-[#EAB308]" />
                    <p className="mt-2 text-sm font-black">You&apos;re offline • Showing saved items</p>
                    <button onClick={() => notify("Will retry when online")} className="mt-2 inline-flex items-center gap-1 rounded-xl bg-[#0B5374] px-3 py-1.5 text-xs font-bold text-white"><RefreshCw className="h-3 w-3" /> Retry when online</button>
                  </>
                )}
                {uiDemo === "skeleton" && (
                  <div className="mx-auto max-w-sm space-y-2">
                    <div className="h-5 w-1/2 animate-pulse rounded bg-white" />
                    <div className="h-12 w-full animate-pulse rounded-xl bg-white" />
                    <div className="h-12 w-full animate-pulse rounded-xl bg-white" />
                  </div>
                )}
              </div>
            </div>

            {/* Tiny Taps Interactive Row */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-5 text-[#0B5374] shadow-sm">
                <p className="text-xs font-extrabold text-[#5CB2C7]">Tiny Tap • Rate it</p>
                <div className="mt-3 flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} onClick={() => setRating(s)}>
                      <Star className={`h-6 w-6 ${s <= rating ? "fill-[#EAB308] text-[#EAB308]" : "text-[#E3EBF0]"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-white p-5 text-[#0B5374] shadow-sm">
                <p className="text-xs font-extrabold text-[#5CB2C7]">Tiny Tap • Hold to confirm</p>
                <button
                  onMouseDown={() => setTimeout(() => setHoldDone(true), 450)}
                  onClick={() => setHoldDone((v) => !v)}
                  className={`mt-3 w-full rounded-xl py-2.5 text-xs font-black transition ${
                    holdDone ? "bg-[#EAB308] text-[#0B5374]" : "bg-[#0B5374] text-white"
                  }`}
                >
                  {holdDone ? "Confirmed ✓" : "Hold / Tap to Confirm"}
                </button>
              </div>

              <div className="rounded-3xl bg-white p-5 text-[#0B5374] shadow-sm">
                <p className="text-xs font-extrabold text-[#5CB2C7]">Tiny Tap • Day / Night</p>
                <button
                  onClick={() => setNightMode((v) => !v)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E3EBF0] py-2.5 text-xs font-black"
                >
                  {nightMode ? <Sun className="h-4 w-4 text-[#EAB308]" /> : <Moon className="h-4 w-4 text-[#0B5374]" />}
                  {nightMode ? "Switch to Day" : "Switch to Night"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Bottom Pill Nav */}
      <nav className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#0B5374] p-1.5 text-white shadow-2xl ring-1 ring-[#99DBE5]/40">
        {[
          { key: "plate" as Mode, label: "Plate", icon: Flame },
          { key: "icecream" as Mode, label: "Crust", icon: IceCreamCone },
          { key: "burger" as Mode, label: "Carte", icon: Layers },
          { key: "bundle" as Mode, label: "3-Pack", icon: Box },
          { key: "uistates" as Mode, label: "States", icon: Check },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
              mode === key ? "bg-[#EAB308] text-[#0B5374]" : "text-[#99DBE5] hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Hidden close helper import check */}
      <span className="hidden"><X /></span>
    </div>
  );
}
