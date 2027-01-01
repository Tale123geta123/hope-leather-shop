import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ClipboardList,
  Gem,
  HandHeart,
  Instagram,
  Mail,
  Menu,
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  MessageCircle,
  Music2,
  Quote,
  RefreshCcw,
  Ruler,
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

/* ------------------------------------------------------------------ */
/*  Editable brand data (owner-confirmed 2027-01-01).                 */
/*  Instagram @hope_leather · TikTok @hope.leather · Addis Ababa.     */
/*  Prices in Ethiopian Birr (ETB); payment: Telebirr or bank.       */
/*  TODO(owner): add Telebirr/bank details and WhatsApp number.       */
/* ------------------------------------------------------------------ */
const ORDER_EMAIL = "hobeplease@gmail.com";
const SHOP_CITY = "Addis Ababa";
const SHOP_HOURS = "Mon–Sat, 8:00 AM – 8:00 PM (Ethiopian time)";
const INSTAGRAM_URL = "https://instagram.com/hope_leather";
const TIKTOK_URL = "https://tiktok.com/@hope.leather";
const WHATSAPP_URL = "https://wa.me/"; // TODO(owner): add WhatsApp number, e.g. https://wa.me/2519XXXXXXXX
const TELEBIRR_LABEL = "Telebirr or bank transfer";

export function formatETB(value: number): string {
  return `${value.toLocaleString("en-US")} ETB`;
}

export type CartItem = { productId: string; qty: number };
export type OrderRecord = {
  id: string; date: string; customer: string; contact: string; city: string; payment: string;
  items: { productId: string; name: string; price: number; qty: number }[]; total: number; status: string;
};
export const CART_KEY = "hope-cart-v1";
export const ORDERS_KEY = "hope-orders-v1";
export function loadOrders(): OrderRecord[] {
  try { const raw = localStorage.getItem(ORDERS_KEY); return raw ? JSON.parse(raw) : []; } catch { return []; }
}
export function saveOrder(order: OrderRecord) {
  try { const orders = loadOrders(); orders.unshift(order); localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
}
export function loadCart(): CartItem[] {
  try { const raw = localStorage.getItem(CART_KEY); return raw ? JSON.parse(raw) : []; } catch { return []; }
}

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  badge?: string;
  specs: { label: string; value: string }[];
};

export const PRODUCTS: Product[] = [
  {
    id: "classic-tote",
    name: "The Classic Tote",
    tagline: "For workdays & weekends",
    description:
      "Spacious enough for work, stylish enough for the weekend. Structured panels keep their shape, and the top zip keeps everything safely inside.",
    price: 8500,
    image: "/images/photo6.jpg",
    alt: "The Classic Tote — taupe pebbled-leather structured handbag with gold-tone buckle, held in hand",
    badge: "Best Seller",
    specs: [
      { label: "Size", value: '35 × 27 × 13 cm (13.8" × 10.6" × 5.1")' },
      { label: "Interior", value: "Main compartment, zip pocket & slip pockets" },
      { label: "Closure & strap", value: "Top zip · twin top handles + detachable shoulder strap" },
      { label: "Leather", value: "Full-grain, pebbled finish" },
    ],
  },
  {
    id: "daily-crossbody",
    name: "The Daily Crossbody",
    tagline: "Effortless, on the go",
    description:
      "Lightweight genuine leather for effortless on-the-go elegance. Soft structure, an easy flap closure, and a strap you can adjust to your day.",
    price: 5500,
    image: "/images/photo5.jpg",
    alt: "The Daily Crossbody — two-tone brown leather bag with gold clasp, held by its top handle",
    specs: [
      { label: "Size", value: '26 × 20 × 9 cm (10.2" × 7.9" × 3.5")' },
      { label: "Interior", value: "Flap compartment with inner zip pocket" },
      { label: "Closure & strap", value: "Flap with gold clasp · adjustable crossbody strap" },
      { label: "Leather", value: "Genuine smooth leather with suede-look panel" },
    ],
  },
  {
    id: "evening-clutch",
    name: "The Evening Clutch",
    tagline: "The finishing touch",
    description:
      "Minimalist design that completes any outfit. Clean lines, a secure clasp, and just enough room for the evening essentials.",
    price: 4500,
    image: "/images/photo1.jpg",
    alt: "The Evening Clutch — warm brown structured handbag with gold hardware in soft sunlight",
    specs: [
      { label: "Size", value: '24 × 16 × 8 cm (9.4" × 6.3" × 3.1")' },
      { label: "Interior", value: "Single compartment with small zip pocket" },
      { label: "Closure & strap", value: "Secure clasp · short handle + detachable shoulder strap" },
      { label: "Leather", value: "Genuine leather, smooth finish" },
    ],
  },
];

const TESTIMONIALS = [
  {
    quote: "I carry the Tote to work every day. It fits my laptop and still looks neat — the leather already feels like mine.",
    name: "Meron T.",
    detail: "Classic Tote · Addis Ababa",
  },
  {
    quote: "Light, comfortable, and the strap doesn't dig in. I use the Crossbody for errands and evenings — it goes with everything.",
    name: "Selam A.",
    detail: "Daily Crossbody · Addis Ababa",
  },
  {
    quote: "Bought the Clutch for a wedding and ended up using it most weekends. Simple, well made, and the colour is even nicer in person.",
    name: "Hanna G.",
    detail: "Evening Clutch · Hawassa",
  },
];

const SERVICES = [
  {
    icon: Truck,
    title: "Delivery",
    text: "Based in Addis Ababa, we deliver in the city in 1–2 days and to selected regional cities in 2–4 days. Delivery is confirmed with you by phone or DM before dispatch.",
  },
  {
    icon: RefreshCcw,
    title: "Returns & exchanges",
    text: "Changed your mind or need a different bag? Returns and exchanges are welcome — just message us within 7 days. Bags must be unused and in their original condition.",
  },
  {
    icon: ShieldCheck,
    title: "Leather care",
    text: "Keep leather dry, store it stuffed and away from direct sun, and wipe with a soft dry cloth. Condition occasionally with a leather balm to keep it supple.",
  },
];

const CARE_TIPS = [
  "Wipe with a soft, dry cloth after use — avoid water and perfume directly on the leather.",
  "Stuff the bag with tissue when storing, and keep it in its dust bag away from sunlight.",
  "Condition every few months with a small amount of leather balm, tested first on a hidden spot.",
  "If leather gets wet, let it dry naturally at room temperature — never with heat.",
];

const WHY = [
  {
    icon: Gem,
    title: "100% Genuine Leather",
    text: "Durable materials that age beautifully over time.",
  },
  {
    icon: Sparkles,
    title: "Thoughtful Design",
    text: "Practical pockets and comfortable straps for everyday use.",
  },
  {
    icon: HandHeart,
    title: "Ethically Crafted",
    text: "Made with care and precision by skilled artisans.",
  },
];

/* ------------------------------------------------------------------ */
/*  Small helpers                                                      */
/* ------------------------------------------------------------------ */
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-leather uppercase">
      <span className="h-px w-10 bg-leather/60" aria-hidden="true" />
      {children}
    </p>
  );
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="group inline-flex flex-col items-center leading-none" aria-label="HOPE Leather — home">
      <span className={`font-display text-[26px] font-bold tracking-[0.18em] ${light ? "text-cream" : "text-charcoal"}`}>
        HOPE
      </span>
      <span className={`mt-1 text-[10px] font-semibold tracking-[0.55em] uppercase ${light ? "text-sand" : "text-leather"}`}>
        Leather
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Order dialog                                                       */
/* ------------------------------------------------------------------ */
function OrderDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (product) {
      setSent(false);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (product) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`HOPE Order — ${product.name}`);
    const body = encodeURIComponent(
      `Hello HOPE Leather,\n\nI would like to order:\n• Bag: ${product.name} (${formatETB(product.price)})\n• Quantity: ${quantity}\n• Total: ${formatETB(product.price * quantity)}\n• Payment: ${TELEBIRR_LABEL}\n• My name: ${name}\n• Phone / email: ${contact}${note ? `\n• Note: ${note}` : ""}\n\nBag details:\n${product.specs.map((s) => `• ${s.label}: ${s.value}`).join("\n")}\n\nThank you!`
    );
    saveOrder({ id: "HOPE-" + Date.now().toString(36).toUpperCase(), date: new Date().toISOString(), customer: name, contact, city: SHOP_CITY, payment: TELEBIRR_LABEL, items: [{ productId: product.id, name: product.name, price: product.price, qty: quantity }], total: product.price * quantity, status: "New" });
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Order ${product.name}`}
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-cream p-6 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-leather uppercase">Order via email</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-charcoal">{product.name}</h3>
            <p className="mt-1 text-sm text-charcoal/70">
              {formatETB(product.price)} · Payment by {TELEBIRR_LABEL.toLowerCase()}. We'll confirm availability & delivery by reply.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order form"
            className="rounded-full border border-leather/30 p-2 text-leather transition hover:bg-leather hover:text-cream"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-leather/20 bg-white/70 p-4 text-left">
          {product.specs.map((s) => (
            <div key={s.label}>
              <dt className="text-[11px] font-bold tracking-[0.14em] text-leather uppercase">{s.label}</dt>
              <dd className="mt-0.5 text-[13px] leading-snug text-charcoal/80">{s.value}</dd>
            </div>
          ))}
        </dl>

        {sent ? (
          <div className="mt-6 rounded-2xl border border-leather/25 bg-white/70 p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-leather text-cream">
              <Check className="h-6 w-6" />
            </span>
            <p className="mt-4 font-display text-xl font-semibold text-charcoal">Thank you, {name.split(" ")[0] || "friend"}!</p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
              Your email app should have opened with your order to <strong>{ORDER_EMAIL}</strong>. Just press send there — and
              we'll take it from there.
            </p>
            <Button onClick={onClose} className="mt-5 bg-leather text-cream hover:bg-leather-dark">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="order-name">Your name</Label>
              <Input
                id="order-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Selam Tesfaye"
                className="bg-white/80"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="order-contact">Phone or email</Label>
              <Input
                id="order-contact"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="How can we reach you?"
                className="bg-white/80"
              />
            </div>
            <div className="flex items-end gap-4">
              <div className="space-y-2">
                <Label htmlFor="order-qty">Quantity</Label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="border-leather/40 text-leather"
                  >
                    −
                  </Button>
                  <Input
                    id="order-qty"
                    type="number"
                    min={1}
                    max={20}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                    className="w-16 bg-white/80 text-center"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="border-leather/40 text-leather"
                  >
                    +
                  </Button>
                </div>
              </div>
              <p className="pb-2 text-sm text-charcoal/70">
                Total: <strong className="text-leather">{formatETB(product.price * quantity)}</strong>
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="order-note">Note (optional)</Label>
              <Textarea
                id="order-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Colour preference, delivery city, questions…"
                rows={3}
                className="bg-white/80"
              />
            </div>
            <Button type="submit" className="w-full bg-leather py-6 text-base text-cream hover:bg-leather-dark">
              <Mail className="mr-2 h-5 w-5" /> Send order to {ORDER_EMAIL}
            </Button>
            <p className="text-center text-xs text-charcoal/60">
              Payment by <strong className="text-leather">{TELEBIRR_LABEL}</strong> — we'll send the details when confirming your order.
            </p>
            <p className="text-center text-xs text-charcoal/60">
              Prefer to chat? Message us on{" "}
              <a className="font-semibold text-leather underline" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                Instagram
              </a>{" "}
              or{" "}
              <a className="font-semibold text-leather underline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  );
}


/* ------------------------------------------------------------------ */
/*  Cart drawer + checkout                                            */
/* ------------------------------------------------------------------ */
function CartDrawer({ open, items, onClose, onUpdateQty, onRemove, onPlaced }: {
  open: boolean; items: CartItem[]; onClose: () => void;
  onUpdateQty: (id: string, qty: number) => void; onRemove: (id: string) => void; onPlaced: () => void;
}) {
  const [name, setName] = useState(""); const [contact, setContact] = useState("");
  const [city, setCity] = useState("Addis Ababa"); const [payment, setPayment] = useState("Telebirr");
  const [note, setNote] = useState(""); const [placedId, setPlacedId] = useState<string | null>(null);
  useEffect(() => { if (open) setPlacedId(null); }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  const detailed = items.map(i => ({ ...i, product: PRODUCTS.find(p => p.id === i.productId)! })).filter(i => i.product);
  const total = detailed.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const id = "HOPE-" + Date.now().toString(36).toUpperCase();
    saveOrder({ id, date: new Date().toISOString(), customer: name, contact, city, payment,
      items: detailed.map(i => ({ productId: i.product.id, name: i.product.name, price: i.product.price, qty: i.qty })),
      total, status: "New" });
    const body = encodeURIComponent(`Hello HOPE Leather,\n\nNew order ${id}:\n${detailed.map(i => `• ${i.product.name} x${i.qty} — ${formatETB(i.product.price * i.qty)}`).join("\n")}\nTotal: ${formatETB(total)}\nName: ${name}\nPhone/email: ${contact}\nCity: ${city}\nPayment: ${payment}${note ? `\nNote: ${note}` : ""}\n\nThank you!`);
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(`HOPE Order ${id}`)}&body=${body}`;
    setPlacedId(id); onPlaced();
  };
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-charcoal/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Shopping cart" onClick={onClose}>
      <div className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-cream p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div><p className="text-xs font-semibold tracking-[0.25em] text-leather uppercase">Your Cart</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-charcoal">Shopping Cart</h3></div>
          <button type="button" onClick={onClose} aria-label="Close cart" className="rounded-full border border-leather/30 p-2 text-leather transition hover:bg-leather hover:text-cream"><X className="h-5 w-5" /></button>
        </div>
        {placedId ? (
          <div className="mt-8 rounded-2xl border border-leather/25 bg-white/70 p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-leather text-cream"><Check className="h-6 w-6" /></span>
            <p className="mt-4 font-display text-xl font-semibold text-charcoal">Order {placedId} received!</p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/70">Your email app should open with the order to <strong>{ORDER_EMAIL}</strong> — just press send. We will confirm availability and delivery by reply. Payment by {TELEBIRR_LABEL.toLowerCase()}.</p>
            <Button onClick={onClose} className="mt-5 bg-leather text-cream hover:bg-leather-dark">Continue shopping</Button>
          </div>
        ) : detailed.length === 0 ? (
          <div className="mt-10 text-center"><ShoppingBag className="mx-auto h-10 w-10 text-leather/50" />
            <p className="mt-4 text-charcoal/70">Your cart is empty. Add a bag from the collection.</p>
            <a href="#collection" onClick={onClose} className="mt-4 inline-block rounded-full bg-leather px-6 py-3 font-semibold text-cream">Browse collection</a></div>
        ) : (
          <>
            <ul className="mt-6 space-y-4">
              {detailed.map(i => (
                <li key={i.product.id} className="flex gap-3 rounded-2xl border border-leather/20 bg-white/70 p-3">
                  <img src={i.product.image} alt={i.product.alt} className="h-16 w-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between gap-2"><p className="font-display font-semibold text-charcoal">{i.product.name}</p>
                    <button type="button" onClick={() => onRemove(i.product.id)} aria-label={`Remove ${i.product.name}`} className="text-leather/70 hover:text-leather"><Trash2 className="h-4 w-4" /></button></div>
                    <p className="text-sm text-charcoal/65">{formatETB(i.product.price)}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2">
                        <button type="button" aria-label="Decrease quantity" onClick={() => onUpdateQty(i.product.id, Math.max(1, i.qty - 1))} className="rounded-full border border-leather/40 p-1 text-leather"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-6 text-center font-semibold">{i.qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => onUpdateQty(i.product.id, i.qty + 1)} className="rounded-full border border-leather/40 p-1 text-leather"><Plus className="h-3.5 w-3.5" /></button>
                      </span>
                      <strong className="text-leather">{formatETB(i.product.price * i.qty)}</strong>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-between border-t border-leather/20 pt-4 text-lg"><span className="font-semibold text-charcoal">Total</span><strong className="text-leather">{formatETB(total)}</strong></div>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <p className="text-xs font-semibold tracking-[0.25em] text-leather uppercase">Checkout — delivery & payment</p>
              <div className="space-y-2"><Label htmlFor="co-name">Your name</Label><Input id="co-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Selam Tesfaye" className="bg-white/80" /></div>
              <div className="space-y-2"><Label htmlFor="co-contact">Phone or email</Label><Input id="co-contact" required value={contact} onChange={(e) => setContact(e.target.value)} placeholder="How can we reach you?" className="bg-white/80" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2"><Label htmlFor="co-city">City</Label>
                  <select id="co-city" value={city} onChange={(e) => setCity(e.target.value)} className="h-10 w-full rounded-md border border-leather/25 bg-white/80 px-3 text-sm"><option>Addis Ababa</option><option>Hawassa</option><option>Mekelle</option><option>Adama</option><option>Other (we will confirm)</option></select></div>
                <div className="space-y-2"><Label htmlFor="co-pay">Payment</Label>
                  <select id="co-pay" value={payment} onChange={(e) => setPayment(e.target.value)} className="h-10 w-full rounded-md border border-leather/25 bg-white/80 px-3 text-sm"><option>Telebirr</option><option>Bank transfer</option></select></div>
              </div>
              <div className="space-y-2"><Label htmlFor="co-note">Note (optional)</Label><Textarea id="co-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Colour, delivery time, questions…" className="bg-white/80" /></div>
              <Button type="submit" className="w-full rounded-full bg-leather py-3.5 text-cream hover:bg-leather-dark"><ShoppingBag className="mr-2 h-4 w-4" /> Place Order — {formatETB(total)}</Button>
              <p className="text-center text-xs text-charcoal/60">Ordering sends an email to {ORDER_EMAIL}. We confirm payment details (Telebirr / bank) and delivery before dispatch.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [cartOpen, setCartOpen] = useState(false);
  useEffect(() => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} }, [cart]);
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const addToCart = (productId: string) => {
    setCart(prev => { const found = prev.find(i => i.productId === productId); return found ? prev.map(i => i.productId === productId ? { ...i, qty: i.qty + 1 } : i) : [...prev, { productId, qty: 1 }]; });
    setCartOpen(true);
  };
  const updateQty = (id: string, qty: number) => setCart(prev => prev.map(i => i.productId === id ? { ...i, qty } : i));
  const removeItem = (id: string) => setCart(prev => prev.filter(i => i.productId !== id));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#collection", label: "Collection" },
    { href: "#why", label: "Why HOPE" },
    { href: "#reviews", label: "Reviews" },
    { href: "#service", label: "Service & Care" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div id="top" className="min-h-screen bg-cream font-body text-charcoal">
      {/* Header */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled ? "border-leather/15 bg-cream/90 shadow-[0_8px_30px_rgba(92,58,33,0.08)] backdrop-blur" : "border-transparent bg-cream"
        }`}
      >
        <div className="container flex items-center justify-between py-3">
          <Wordmark />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-charcoal/80 transition hover:text-leather">
                {l.label}
              </a>
            ))}
<button type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`} className="relative rounded-full border border-leather/40 p-2.5 text-leather transition hover:bg-leather hover:text-cream">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-leather px-1 text-[11px] font-bold text-cream">{cartCount}</span>}
            </button>
            <a
              href="#collection"
              className="inline-flex items-center gap-2 rounded-full bg-leather px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-leather-dark"
            >
              <ShoppingBag className="h-4 w-4" /> Shop Collection
            </a>
          </nav>
          <span className="flex items-center gap-2 md:hidden">
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`} className="relative rounded-full border border-leather/30 p-2.5 text-leather">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-leather px-1 text-[11px] font-bold text-cream">{cartCount}</span>}
            </button>
          </span>
          <button
            type="button"
            className="rounded-full border border-leather/30 p-2.5 text-leather md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-leather/15 bg-cream px-6 py-4 md:hidden" aria-label="Mobile">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3 py-3 font-display text-lg font-semibold text-charcoal transition hover:bg-cream-deep hover:text-leather"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#collection"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-leather px-5 py-3 font-semibold text-cream"
                >
                  <ShoppingBag className="h-4 w-4" /> Shop Collection
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sand/60 blur-3xl" aria-hidden="true" />
          <div className="container relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>Handcrafted Leather Bags</Eyebrow>
              <h1 className="mt-5 font-display text-5xl leading-[1.08] font-semibold text-charcoal sm:text-6xl lg:text-7xl">
                Timeless Style.
                <br />
                <span className="text-leather italic">Everyday Hope.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/75">
                Handcrafted genuine leather bags designed for the modern woman.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 rounded-full bg-leather px-8 py-4 font-semibold text-cream shadow-[0_12px_30px_rgba(92,58,33,0.35)] transition hover:bg-leather-dark"
                >
                  Shop Collection <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border border-leather/40 px-8 py-4 font-semibold text-leather transition hover:bg-leather/10"
                >
                  Our Story
                </a>
              </div>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-leather/20 pt-8">
                <div>
                  <dt className="sr-only">Material</dt>
                  <dd className="font-display text-2xl font-semibold text-leather">100%</dd>
                  <dd className="mt-1 text-xs tracking-wide text-charcoal/65 uppercase">Genuine leather</dd>
                </div>
                <div>
                  <dt className="sr-only">Craft</dt>
                  <dd className="font-display text-2xl font-semibold text-leather">Handmade</dd>
                  <dd className="mt-1 text-xs tracking-wide text-charcoal/65 uppercase">By artisans</dd>
                </div>
                <div>
                  <dt className="sr-only">Design</dt>
                  <dd className="font-display text-2xl font-semibold text-leather">Timeless</dd>
                  <dd className="mt-1 text-xs tracking-wide text-charcoal/65 uppercase">Everyday design</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={150} className="relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-3 rounded-t-[999px] rounded-b-[2rem] border border-leather/30" aria-hidden="true" />
                <img
                  src="/images/photo6.jpg"
                  alt="Woman holding a taupe pebbled genuine-leather handbag with gold-tone buckle"
                  className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-[0_30px_60px_rgba(92,58,33,0.3)]"
                />
                <figure className="absolute -bottom-5 -left-4 rounded-2xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur sm:-left-8">
                  <blockquote className="font-display text-base text-charcoal italic">"A bag that ages beautifully."</blockquote>
                  <figcaption className="mt-1 text-xs font-semibold tracking-[0.2em] text-leather uppercase">
                    100% Genuine Leather
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Craft detail strip — new detail photos */}
        <section aria-label="Craft details" className="pb-4">
          <div className="container grid grid-cols-2 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {[
              { src: "/images/photo7.jpg", alt: "Close-up of tan pebbled leather, stitching and zip detail", label: "Pebbled grain & hand stitching" },
              { src: "/images/photo8.jpg", alt: "Close-up inside a burgundy leather bag showing zip pockets and lining", label: "Thoughtful interior pockets" },
              { src: "/images/photo5.jpg", alt: "Two-tone brown leather bag held by its handles", label: "Made for every day" },
              { src: "/images/photo6.jpg", alt: "Taupe leather handbag carried in hand", label: "Timeless, in hand" },
            ].map((d, i) => (
              <Reveal key={d.src} delay={i * 90}>
                <figure className="group overflow-hidden rounded-[1.5rem] shadow-[0_14px_35px_rgba(92,58,33,0.14)] ring-1 ring-leather/10">
                  <img src={d.src} alt={d.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
                  <figcaption className="bg-white/95 px-4 py-3 text-center text-xs font-semibold tracking-[0.14em] text-leather uppercase">
                    {d.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Featured Collection */}
        <section id="collection" className="scroll-mt-24 bg-cream-deep/60 py-20 md:py-24">
          <div className="container">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.3em] text-leather uppercase">Featured Collection</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
                Bags made to carry your <span className="text-leather italic">confidence</span>
              </h2>
              <p className="mt-4 text-charcoal/70">
                Three timeless silhouettes, handcrafted in genuine leather — choose the one that fits your every day.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {PRODUCTS.map((p, i) => (
                <Reveal key={p.id} delay={i * 120} className={i === 1 ? "md:translate-y-8" : ""}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_45px_rgba(92,58,33,0.12)] ring-1 ring-leather/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(92,58,33,0.22)]">
                    <div className="relative overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      {p.badge && (
                        <span className="absolute top-4 left-4 rounded-full bg-leather px-3.5 py-1.5 text-xs font-bold tracking-wide text-cream uppercase shadow">
                          {p.badge}
                        </span>
                      )}
                      <span className="absolute right-4 bottom-4 rounded-full bg-cream px-4 py-1.5 font-display text-lg font-bold text-leather shadow">
                        {formatETB(p.price)}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <p className="text-xs font-semibold tracking-[0.22em] text-leather/80 uppercase">{p.tagline}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-charcoal">{p.name}</h3>
                      <p className="mt-3 flex-1 leading-relaxed text-charcoal/70">{p.description}</p>
                      <dl className="mt-5 space-y-2.5 border-t border-leather/15 pt-5">
                        {p.specs.map((s) => (
                          <div key={s.label} className="flex gap-3 text-sm">
                            <dt className="w-24 shrink-0 font-semibold text-leather">{s.label}</dt>
                            <dd className="text-charcoal/75">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-6 flex gap-2">
                        <Button onClick={() => addToCart(p.id)} className="flex-1 rounded-full bg-leather py-3.5 text-cream transition hover:bg-leather-dark">
                          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                        </Button>
                        <Button onClick={() => setOrderProduct(p)} variant="outline" className="rounded-full border-leather/50 px-4 py-3.5 text-leather transition hover:bg-leather/10">
                          Order Now
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-charcoal/70">
              Prices are in Ethiopian Birr. Payment by <strong className="text-leather">{TELEBIRR_LABEL}</strong> — details confirmed when you order.
            </p>
          </div>
        </section>

        {/* Why Choose Hope */}
        <section id="why" className="scroll-mt-24 py-20 md:py-24">
          <div className="container">
            <Reveal className="max-w-2xl">
              <Eyebrow>Why Choose Hope?</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
                Crafted to be loved, <span className="text-leather italic">every single day</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 120}>
                  <div className="h-full rounded-[1.75rem] border border-leather/15 bg-white/70 p-8 shadow-[0_10px_30px_rgba(92,58,33,0.07)] transition hover:border-leather/35 hover:shadow-[0_18px_45px_rgba(92,58,33,0.14)]">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-leather/10 text-leather">
                      <w.icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">{w.title}</h3>
                    <p className="mt-3 leading-relaxed text-charcoal/70">{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 bg-cream-deep/60 py-20 md:py-24">
          <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/photo7.jpg"
                  alt="Close-up of tan pebbled leather and zip craftsmanship"
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[1.5rem] object-cover shadow-lg"
                />
                <img
                  src="/images/photo8.jpg"
                  alt="Inside a HOPE leather bag — zip pockets and lined interior"
                  loading="lazy"
                  className="mt-10 aspect-[3/4] w-full rounded-t-[999px] rounded-b-[1.5rem] object-cover shadow-lg"
                />
              </div>
            </Reveal>
            <Reveal delay={120} className="order-1 lg:order-2">
              <Eyebrow>About Us</Eyebrow>
              <h2 className="mt-4 font-display text-4xl leading-tight font-semibold text-charcoal sm:text-5xl">
                More than a bag — <span className="text-leather italic">it's your confidence</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/75">
                At Hope, we believe a great bag carries more than just your essentials—it carries your confidence. Every
                piece is crafted with attention to detail so you can step out in timeless style, every single day.
              </p>
              <ul className="mt-8 space-y-3">
                {["Genuine leather that ages beautifully", "Practical pockets, comfortable straps", "Made with care by skilled artisans"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3 text-charcoal/80">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leather text-cream">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
              <a
                href="#collection"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-leather px-7 py-3.5 font-semibold text-cream transition hover:bg-leather-dark"
              >
                Explore the Collection <ArrowRight className="h-5 w-5" />
              </a>
            </Reveal>
          </div>
        </section>

        {/* Customer voices */}
        <section id="reviews" className="scroll-mt-24 py-20 md:py-24">
          <div className="container">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.3em] text-leather uppercase">Customer Voices</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
                In their <span className="text-leather italic">own words</span>
              </h2>
              <p className="mt-4 text-charcoal/70">
                Short notes from women who carry HOPE every day — shared here as examples of the feedback we hear most.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t, i) => (
                <Reveal key={t.name} delay={i * 120}>
                  <figure className="flex h-full flex-col rounded-[1.75rem] border border-leather/15 bg-white/80 p-8 shadow-[0_10px_30px_rgba(92,58,33,0.08)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-leather/10 text-leather">
                      <Quote className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-charcoal/85 italic">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-6 border-t border-leather/15 pt-4">
                      <p className="font-semibold text-charcoal">{t.name}</p>
                      <p className="text-sm text-charcoal/60">{t.detail}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Service, delivery & care */}
        <section id="service" className="scroll-mt-24 bg-cream-deep/60 py-20 md:py-24">
          <div className="container">
            <Reveal className="max-w-2xl">
              <Eyebrow>Service & Care</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
                Good bags, <span className="text-leather italic">looked after</span>
              </h2>
              <p className="mt-4 text-charcoal/70">
                Clear delivery, easy exchanges, and simple leather care — so your bag stays beautiful for years.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 120}>
                  <div className="h-full rounded-[1.75rem] border border-leather/15 bg-white/80 p-8 shadow-[0_10px_30px_rgba(92,58,33,0.07)]">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-leather/10 text-leather">
                      <s.icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-charcoal/70">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={150}>
              <div className="mt-6 grid gap-8 rounded-[1.75rem] border border-leather/15 bg-white/80 p-8 shadow-[0_10px_30px_rgba(92,58,33,0.07)] lg:grid-cols-[auto_1fr] lg:gap-12">
                <div>
                  <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-leather uppercase">
                    <ClipboardList className="h-4 w-4" aria-hidden="true" /> Leather care guide
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-charcoal">Keep it beautiful</h3>
                  <p className="mt-3 max-w-sm text-charcoal/70">
                    Genuine leather rewards a little care. Four simple habits will help your HOPE bag age gracefully.
                  </p>
                </div>
                <ul className="space-y-3 self-center">
                  {CARE_TIPS.map((tip) => (
                    <li key={tip} className="flex items-start gap-3 text-charcoal/80">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leather text-cream">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 bg-leather-dark py-20 text-cream md:py-24">
          <div className="container">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.3em] text-sand uppercase">Contact HOPE</p>
              <h2 className="mt-4 font-display text-4xl leading-tight font-semibold sm:text-5xl">
                Ready to find your new <span className="italic">favorite bag?</span>
              </h2>
              <p className="mt-5 text-cream/75">
                Message us on Instagram, TikTok or WhatsApp — or order directly by DM. We usually reply within the day.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center gap-3 rounded-3xl border border-cream/20 bg-white/5 px-6 py-8 text-center transition hover:border-cream/50 hover:bg-white/10"
                >
                  <Instagram className="h-8 w-8 text-sand transition group-hover:scale-110" aria-hidden="true" />
                  <span className="font-display text-xl font-semibold">Instagram</span>
                  <span className="text-sm text-cream/70">@hope_leather · Order via DM</span>
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center gap-3 rounded-3xl border border-cream/20 bg-white/5 px-6 py-8 text-center transition hover:border-cream/50 hover:bg-white/10"
                >
                  <Music2 className="h-8 w-8 text-sand transition group-hover:scale-110" aria-hidden="true" />
                  <span className="font-display text-xl font-semibold">TikTok</span>
                  <span className="text-sm text-cream/70">@hope.leather · See our bags in motion</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center gap-3 rounded-3xl border border-cream/20 bg-white/5 px-6 py-8 text-center transition hover:border-cream/50 hover:bg-white/10"
                >
                  <MessageCircle className="h-8 w-8 text-sand transition group-hover:scale-110" aria-hidden="true" />
                  <span className="font-display text-xl font-semibold">WhatsApp</span>
                  <span className="text-sm text-cream/70">Chat & order with us</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 flex flex-col items-center gap-2 text-center text-cream/80">
                <p>
                  Prefer email?{" "}
                  <a
                    href={`mailto:${ORDER_EMAIL}`}
                    className="inline-flex items-center gap-2 font-semibold text-sand underline decoration-sand/50 underline-offset-4 transition hover:text-cream"
                  >
                    <Mail className="h-4 w-4" /> {ORDER_EMAIL}
                  </a>
                </p>
                <p className="text-sm text-cream/65">
                  {SHOP_CITY} · {SHOP_HOURS} · Payment by {TELEBIRR_LABEL}
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-cream/10 bg-leather-dark py-10 text-cream">
        <div className="container flex flex-col items-center gap-6 text-center">
          <Wordmark light />
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2" aria-label="Footer">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-cream/75 transition hover:text-sand">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="HOPE on Instagram" className="rounded-full border border-cream/25 p-2.5 transition hover:bg-cream hover:text-leather-dark">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer" aria-label="HOPE on TikTok" className="rounded-full border border-cream/25 p-2.5 transition hover:bg-cream hover:text-leather-dark">
              <Music2 className="h-5 w-5" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="HOPE on WhatsApp" className="rounded-full border border-cream/25 p-2.5 transition hover:bg-cream hover:text-leather-dark">
              <MessageCircle className="h-5 w-5" />
            </a>
            <a href={`mailto:${ORDER_EMAIL}`} aria-label="Email HOPE Leather" className="rounded-full border border-cream/25 p-2.5 transition hover:bg-cream hover:text-leather-dark">
              <Mail className="h-5 w-5" />
            </a>
          </div>
          <p className="text-sm text-cream/60">© 2027 Hope Leather. All rights reserved.</p>
          <a href="/admin" className="text-xs text-cream/50 underline underline-offset-4 transition hover:text-sand">Admin Dashboard (Demo)</a>
          <p className="rounded-full border border-cream/25 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-sand uppercase">
            Concept / Portfolio Showcase
          </p>
        </div>
      </footer>

      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onUpdateQty={updateQty} onRemove={removeItem} onPlaced={() => setCart([])} />
      <OrderDialog product={orderProduct} onClose={() => setOrderProduct(null)} />
    </div>
  );
}
